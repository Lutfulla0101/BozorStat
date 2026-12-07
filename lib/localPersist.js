import fs from 'fs';
import path from 'path';

const DATA_FILE = process.env.VERCEL
  ? '/tmp/.bozorstat-users.json'
  : path.join(process.cwd(), '.bozorstat-users.json');

export function loadPersistedState() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('[BozorStat Persist] Failed to read local store:', err.message);
  }
  return null;
}

export function savePersistedState(store) {
  try {
    const payload = {
      users: store.users || [],
      subscriptions: store.subscriptions || [],
      competitors: store.competitors || [],
      favorites: store.favorites || [],
      history: store.history || [],
      aiConversations: store.aiConversations || [],
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), 'utf8');
  } catch (err) {
    console.warn('[BozorStat Persist] Failed to write local store:', err.message);
  }
}
