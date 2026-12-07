import mongoose from 'mongoose';

const PriceHistorySchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true,
    },
    marketplaceSlug: {
      type: String,
      required: true,
      index: true,
    },
    price: { type: Number, required: true },
    inStock: { type: Boolean, default: true },
    recordedAt: { type: Date, default: Date.now, index: true },
    dataType: {
      type: String,
      enum: ['verified', 'estimated', 'demo'],
      default: 'demo',
    },
  },
  { timestamps: true }
);

PriceHistorySchema.index({ productId: 1, marketplaceSlug: 1, recordedAt: -1 });

export default mongoose.models.PriceHistory || mongoose.model('PriceHistory', PriceHistorySchema);
