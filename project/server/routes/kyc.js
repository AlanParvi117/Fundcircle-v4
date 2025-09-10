import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock KYC data
const mockKycData = {
  '1': {
    status: 'in-progress',
    completionPercentage: 25,
    trustScore: 65,
    trustBadge: 'silver',
    documents: {
      identity: { uploaded: true, verified: true, points: 15 },
      address: { uploaded: false, verified: false, points: 0 },
      income: { uploaded: false, verified: false, points: 0 },
      financial: { uploaded: false, verified: false, points: 0 }
    }
  }
};

// Get KYC status
router.get('/status', authenticateToken, (req, res) => {
  const kycData = mockKycData[req.user.userId] || {
    status: 'pending',
    completionPercentage: 0,
    trustScore: 50,
    trustBadge: 'bronze',
    documents: {
      identity: { uploaded: false, verified: false, points: 0 },
      address: { uploaded: false, verified: false, points: 0 },
      income: { uploaded: false, verified: false, points: 0 },
      financial: { uploaded: false, verified: false, points: 0 }
    }
  };
  
  res.json(kycData);
});

// Upload document
router.post('/upload/:documentType', authenticateToken, (req, res) => {
  const { documentType } = req.params;
  const userId = req.user.userId;
  
  if (!mockKycData[userId]) {
    mockKycData[userId] = {
      status: 'pending',
      completionPercentage: 0,
      trustScore: 50,
      trustBadge: 'bronze',
      documents: {
        identity: { uploaded: false, verified: false, points: 0 },
        address: { uploaded: false, verified: false, points: 0 },
        income: { uploaded: false, verified: false, points: 0 },
        financial: { uploaded: false, verified: false, points: 0 }
      }
    };
  }
  
  // Mock document upload
  if (mockKycData[userId].documents[documentType]) {
    mockKycData[userId].documents[documentType].uploaded = true;
    mockKycData[userId].documents[documentType].verified = true;
    mockKycData[userId].documents[documentType].points = 15;
    
    // Recalculate completion and trust score
    const totalPoints = Object.values(mockKycData[userId].documents)
      .reduce((sum, doc) => sum + doc.points, 0);
    
    mockKycData[userId].completionPercentage = Math.min(100, (totalPoints / 60) * 100);
    mockKycData[userId].trustScore = 50 + totalPoints;
    
    // Update trust badge
    if (mockKycData[userId].trustScore >= 95) {
      mockKycData[userId].trustBadge = 'platinum';
    } else if (mockKycData[userId].trustScore >= 80) {
      mockKycData[userId].trustBadge = 'gold';
    } else if (mockKycData[userId].trustScore >= 65) {
      mockKycData[userId].trustBadge = 'silver';
    }
    
    if (mockKycData[userId].completionPercentage === 100) {
      mockKycData[userId].status = 'completed';
    } else {
      mockKycData[userId].status = 'in-progress';
    }
  }
  
  res.json({
    success: true,
    kycData: mockKycData[userId]
  });
});

export default router;