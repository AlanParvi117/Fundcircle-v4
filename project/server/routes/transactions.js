import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock transactions data
const mockTransactions = {
  '1': [
    {
      id: '1',
      type: 'topup',
      amount: 1000,
      status: 'completed',
      description: 'Wallet top-up via Stripe',
      createdAt: new Date('2024-01-15T10:30:00Z')
    },
    {
      id: '2',
      type: 'deposit_locked',
      amount: 100,
      status: 'completed',
      description: 'Security deposit for Emergency Fund Builder',
      createdAt: new Date('2024-01-16T14:20:00Z')
    },
    {
      id: '3',
      type: 'contribution',
      amount: 200,
      status: 'completed',
      description: 'Monthly contribution to Emergency Fund Builder',
      createdAt: new Date('2024-01-20T09:00:00Z')
    },
    {
      id: '4',
      type: 'payout',
      amount: 350,
      status: 'completed',
      description: 'Payout from completed Investment Circle',
      createdAt: new Date('2024-01-25T16:45:00Z')
    }
  ]
};

// Get transaction history
router.get('/history', authenticateToken, (req, res) => {
  const transactions = mockTransactions[req.user.userId] || [];
  res.json(transactions);
});

// Get upcoming transactions
router.get('/upcoming', authenticateToken, (req, res) => {
  const upcoming = [
    {
      id: 'upcoming-1',
      type: 'contribution',
      amount: 200,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      description: 'Monthly contribution to Emergency Fund Builder'
    },
    {
      id: 'upcoming-2',
      type: 'payout',
      amount: 1250,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
      description: 'Expected payout from Investment Growth Circle'
    }
  ];
  
  res.json(upcoming);
});

export default router;