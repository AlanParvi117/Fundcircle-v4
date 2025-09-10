import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  targetAmount: {
    type: Number,
    required: true
  },
  currentAmount: {
    type: Number,
    default: 0
  },
  monthlyContribution: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  interestRate: {
    type: Number,
    required: true
  },
  riskLevel: {
    type: String,
    enum: ['low', 'medium', 'high'],
    required: true
  },
  category: String,
  minTrustScore: {
    type: Number,
    default: 50
  },
  securityDeposit: {
    type: Number,
    required: true
  },
  participants: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    depositLocked: {
      type: Number,
      default: 0
    }
  }],
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active'
  },
  startDate: Date,
  endDate: Date
}, {
  timestamps: true
});

export default mongoose.model('Campaign', campaignSchema);