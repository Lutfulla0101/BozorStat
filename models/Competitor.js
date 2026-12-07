import mongoose from 'mongoose';

const CompetitorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      default: null,
    },
    productName: { type: String, required: true, trim: true },
    sellerName: { type: String, required: true, trim: true },
    marketplace: {
      type: String,
      required: true,
      enum: ['uzum', 'olcha', 'asaxiy', 'sello', 'zoodmall', 'wildberries', 'ozon', 'listee'],
    },
    currentPrice: { type: Number, required: true },
    previousPrice: { type: Number, required: true },
    rating: { type: Number, default: 4.5 },
    inStock: { type: Boolean, default: true },
    alertOnPriceDrop: { type: Boolean, default: true },
    targetPrice: { type: Number, default: null },
    priceHistory: [
      {
        date: String,
        price: Number,
      },
    ],
    notes: { type: String, default: '' },
    dataType: {
      type: String,
      enum: ['verified', 'estimated', 'demo'],
      default: 'demo',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Competitor || mongoose.model('Competitor', CompetitorSchema);
