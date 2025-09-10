import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  firstName: String,
  lastName: String,
  phone: String,
  dateOfBirth: Date,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  wallet: {
    balance: {
      type: Number,
      default: 0
    },
    lockedBalance: {
      type: Number,
      default: 0
    }
  },
  kyc: {
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed', 'rejected'],
      default: 'pending'
    },
    completionPercentage: {
      type: Number,
      default: 0
    },
    trustScore: {
      type: Number,
      default: 50
    },
    trustBadge: {
      type: String,
      enum: ['bronze', 'silver', 'gold', 'platinum'],
      default: 'bronze'
    },
    documents: {
      identity: {
        uploaded: { type: Boolean, default: false },
        verified: { type: Boolean, default: false },
        points: { type: Number, default: 0 }
      },
      address: {
        uploaded: { type: Boolean, default: false },
        verified: { type: Boolean, default: false },
        points: { type: Number, default: 0 }
      },
      income: {
        uploaded: { type: Boolean, default: false },
        verified: { type: Boolean, default: false },
        points: { type: Number, default: 0 }
      },
      financial: {
        uploaded: { type: Boolean, default: false },
        verified: { type: Boolean, default: false },
        points: { type: Number, default: 0 }
      }
    }
  },
  settings: {
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      sms: { type: Boolean, default: false }
    },
    twoFactorEnabled: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

export default mongoose.model('User', userSchema);