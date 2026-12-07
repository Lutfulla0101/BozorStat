import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    plan: {
      type: String,
      enum: ['FREE', 'PRO', 'BUSINESS'],
      default: 'FREE',
    },
    status: {
      type: String,
      enum: ['active', 'trial', 'cancelled', 'expired'],
      default: 'active',
    },
    billingCycle: {
      type: String,
      enum: ['monthly', 'yearly'],
      default: 'monthly',
    },
    aiCreditsUsed: { type: Number, default: 0 },
    aiCreditsLimit: { type: Number, default: 10 },
    competitorLimit: { type: Number, default: 3 },
    renewsAt: { type: Date, default: null },
    paymentConfigured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Subscription || mongoose.model('Subscription', SubscriptionSchema);
