import mongoose from 'mongoose';

const MarketplaceListingSchema = new mongoose.Schema(
  {
    marketplaceId: { type: String, required: true },
    marketplaceName: { type: String, required: true },
    price: { type: Number, required: true },
    previousPrice: { type: Number },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    stockEstimate: { type: Number, default: 0 },
    sellerName: { type: String, default: '' },
    url: { type: String, default: '' },
    dataType: {
      type: String,
      enum: ['verified', 'estimated', 'demo'],
      default: 'demo',
    },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, index: true },
    category: { type: String, required: true, index: true },
    brand: { type: String, default: 'Generic', trim: true },
    image: { type: String, default: '' },
    primaryMarketplace: { type: String, required: true, index: true },
    currentPrice: { type: Number, required: true, index: true },
    currency: { type: String, default: 'UZS' },
    rating: { type: Number, default: 4.6, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0 },
    estimatedMonthlyOrders: { type: Number, default: 0 },
    trendDirection: {
      type: String,
      enum: ['up', 'down', 'stable'],
      default: 'stable',
    },
    trendPercent: { type: Number, default: 0 },
    competitionLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    demandLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    opportunityScore: { type: Number, default: 50, min: 0, max: 100, index: true },
    searchInterest: { type: Number, default: 50, min: 0, max: 100 },
    inStock: { type: Boolean, default: true },
    dataType: {
      type: String,
      enum: ['verified', 'estimated', 'demo'],
      default: 'demo',
    },
    listings: [MarketplaceListingSchema],
    tags: [{ type: String }],
  },
  { timestamps: true }
);

ProductSchema.index({ name: 'text', category: 'text', brand: 'text' });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
