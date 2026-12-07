import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || '';

let cached = globalThis.__mongooseConn;
if (!cached) {
  cached = globalThis.__mongooseConn = { conn: null, promise: null, failed: false };
}

/**
 * Connects to MongoDB if MONGODB_URI is configured.
 * Returns { connected: boolean, conn: Mongoose | null }.
 * If MongoDB is not configured or unreachable, gracefully falls back to demoStore.
 */
export async function connectDB() {
  if (!MONGODB_URI) {
    return { connected: false, conn: null };
  }

  if (cached.conn) {
    return { connected: true, conn: cached.conn };
  }

  if (cached.failed) {
    return { connected: false, conn: null };
  }

  try {
    if (!cached.promise) {
      cached.promise = mongoose.connect(MONGODB_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 2500,
      });
    }
    cached.conn = await cached.promise;
    return { connected: true, conn: cached.conn };
  } catch (err) {
    cached.failed = true;
    cached.promise = null;
    console.warn('[BozorStat DB] MongoDB unavailable, using in-memory demo store:', err.message);
    return { connected: false, conn: null };
  }
}
