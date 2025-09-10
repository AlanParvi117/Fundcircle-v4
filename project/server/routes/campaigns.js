import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock campaigns data
const mockCampaigns = [
  {
    id: '1',
    title: 'Emergency Fund Builder',
    description: 'Build your emergency fund with a group of like-minded savers',
    targetAmount: 10000,
    currentAmount: 7500,
    monthlyContribution: 200,
    duration: 12,
    interestRate: 3.5,
    riskLevel: 'low',
    category: 'Savings',
    minTrustScore: 50,
    securityDeposit: 100,
    participants: 15,
    maxParticipants: 20
  },
  {
    id: '2',
    title: 'Investment Growth Circle',
    description: 'Grow your wealth through diversified investments',
    targetAmount: 50000,
    currentAmount: 32000,
    monthlyContribution: 500,
    duration: 24,
    interestRate: 7.2,
    riskLevel: 'medium',
    category: 'Investment',
    minTrustScore: 70,
    securityDeposit: 250,
    participants: 8,
    maxParticipants: 10
  },
  {
    id: '3',
    title: 'High Yield Opportunity',
    description: 'Premium investment opportunity for verified members',
    targetAmount: 100000,
    currentAmount: 25000,
    monthlyContribution: 1000,
    duration: 18,
    interestRate: 12.5,
    riskLevel: 'high',
    category: 'Premium',
    minTrustScore: 85,
    securityDeposit: 500,
    participants: 3,
    maxParticipants: 5
  }
];

// Get available campaigns
router.get('/available', (req, res) => {
  res.json(mockCampaigns);
});

// Get campaign details
router.get('/:id', (req, res) => {
  const campaign = mockCampaigns.find(c => c.id === req.params.id);
  if (!campaign) {
    return res.status(404).json({ message: 'Campaign not found' });
  }
  res.json(campaign);
});

// Join campaign
router.post('/:id/join', authenticateToken, (req, res) => {
  const campaign = mockCampaigns.find(c => c.id === req.params.id);
  if (!campaign) {
    return res.status(404).json({ message: 'Campaign not found' });
  }

  // Mock successful join
  res.json({
    success: true,
    message: 'Successfully joined campaign',
    depositLocked: campaign.securityDeposit,
    nextContribution: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
  });
});

export default router;