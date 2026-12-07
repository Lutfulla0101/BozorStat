import mongoose from 'mongoose';

const MarketplaceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: ['uzum', 'olcha', 'asaxiy', 'sello', 'zoodmall', 'wildberries', 'ozon', 'listee'],
      index: true,
    },
    name: { type: String, required: true },
    website: { type: String, required: true },
    commissionRateDefault: { type: Number, default: 12 },
    integrationStatus: {
      type: String,
      enum: ['connected', 'demo', 'maintenance'],
      default: 'demo',
    },
    dataType: {
      type: String,
      enum: ['verified', 'estimated', 'demo'],
      default: 'demo',
    },
    trackedProductsCount: { type: Number, default: 0 },
    avgDeliveryFeeUzs: { type: Number, default: 15000 },
    lastSyncedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Marketplace || mongoose.model('Marketplace', MarketplaceSchema);
