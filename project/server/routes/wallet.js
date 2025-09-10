import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock wallet data
const mockWallets = {
  '1': {
    balance: 2500.00,
    lockedBalance: 500.00
  }
};

// Get wallet balance
router.get('/balance', authenticateToken, (req, res) => {
  const wallet = mockWallets[req.user.userId] || { balance: 0, lockedBalance: 0 };
  res.json(wallet);
});

// Top up wallet
router.post('/topup', authenticateToken, (req, res) => {
  const { amount } = req.body;
  const userId = req.user.userId;
  
  if (!mockWallets[userId]) {
    mockWallets[userId] = { balance: 0, lockedBalance: 0 };
  }
  
  mockWallets[userId].balance += parseFloat(amount);
  
  res.json({
    success: true,
    newBalance: mockWallets[userId].balance,
    transaction: {
      id: Date.now().toString(),
      type: 'topup',
      amount: parseFloat(amount),
      status: 'completed',
      createdAt: new Date()
    }
  });
});

export default router;