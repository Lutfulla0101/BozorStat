import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true },
    structured: {
      summary: String,
      recommendations: [String],
      risks: [String],
      pricingAdvice: String,
      categoryOpportunity: String,
      dataSourceLabel: String,
    },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const AIConversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, default: 'Новый диалог' },
    providerUsed: { type: String, default: 'bozorstat-engine' },
    messages: [MessageSchema],
  },
  { timestamps: true }
);

export default mongoose.models.AIConversation || mongoose.model('AIConversation', AIConversationSchema);
