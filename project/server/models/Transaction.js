import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  campaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Campaign'
  },
  type: {
    type: String,
    enum: ['topup', 'contribution', 'payout', 'withdrawal', 'deposit_locked', 'deposit_released'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  description: String,
  paymentMethod: String,
  stripePaymentIntentId: String
}, {
  timestamps: true
});

export default mongoose.model('Transaction', transactionSchema);