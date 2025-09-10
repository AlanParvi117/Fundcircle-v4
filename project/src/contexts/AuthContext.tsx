import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  trustScore: number;
  kycStatus: string;
  trustBadge?: string;
  kyc?: {
    status: 'pending' | 'in-progress' | 'completed' | 'rejected';
    completionPercentage: number;
    trustScore: number;
    documents: {
      identity: { uploaded: boolean; verified: boolean; points: number; uploadedAt?: string };
      address: { uploaded: boolean; verified: boolean; points: number; uploadedAt?: string };
      income: { uploaded: boolean; verified: boolean; points: number; uploadedAt?: string };
      financial: { uploaded: boolean; verified: boolean; points: number; uploadedAt?: string };
    };
  };
  campaignTier?: number;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateKyc: (kycData: any) => void;
  calculateTrustScore: () => number;
  getCampaignTier: () => number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // We'll get the notification context from a higher level
  // For now, we'll create a simple notification function
  const triggerKycNotification = (type: string, message: string) => {
    // This will be enhanced when we have access to the notification context
    console.log(`KYC Notification: ${type} - ${message}`);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // For development, set a mock user if token exists
      setUser({
        id: '1',
        name: 'Demo User',
        email: 'demo@fundcircle.com',
        balance: 5420.50,
        trustScore: 150,
        kycStatus: 'verified',
        trustBadge: 'Gold',
        kyc: {
          status: 'in-progress',
          completionPercentage: 75,
          trustScore: 150,
          documents: {
            identity: { uploaded: true, verified: true, points: 25, uploadedAt: '2024-01-10' },
            address: { uploaded: true, verified: true, points: 25, uploadedAt: '2024-01-12' },
            income: { uploaded: true, verified: true, points: 25, uploadedAt: '2024-01-14' },
            financial: { uploaded: false, verified: false, points: 0 }
          }
        },
        campaignTier: 2
      });
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      // Simple validation for demo
      if (!email) {
        throw new Error('Please enter email');
      }
      
      // Mock successful login
      setTimeout(() => {
        const token = 'mock-jwt-token';
        
        triggerKycNotification('success', '🚀 Features Unlocked! Trust Score 100+ achieved - start your first circle today!');
        
        const userData = {
          name: email.split('@')[0] || 'Demo User',
          email: email,
          balance: 5420.50,
          trustScore: 150,
          kycStatus: 'verified',
          trustBadge: 'Gold'
        };
        
        localStorage.setItem('token', token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        setUser(userData);
      }, 500);
    } catch (error: any) {
      throw error;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      // Mock registration for development
      const token = 'mock-jwt-token';
      const userData: User = {
        id: '1',
        name: name,
        email: email,
        balance: 1000.00,
        trustScore: 50,
        kycStatus: 'pending',
        trustBadge: 'Bronze',
        kyc: {
          status: 'pending' as const,
          completionPercentage: 0,
          trustScore: 50,
          documents: {
            identity: { uploaded: false, verified: false, points: 0 },
            address: { uploaded: false, verified: false, points: 0 },
            income: { uploaded: false, verified: false, points: 0 },
            financial: { uploaded: false, verified: false, points: 0 }
          }
        },
        campaignTier: 1
      };
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(userData);
    } catch (error: any) {
      throw new Error('Registration failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const calculateTrustScore = () => {
    if (!user?.kyc) return 50;
    
    const baseScore = 50;
    const kycPoints = Object.values(user.kyc.documents).reduce((total, doc) => total + doc.points, 0);
    return baseScore + kycPoints;
  };

  const getCampaignTier = () => {
    const trustScore = calculateTrustScore();
    
    if (trustScore >= 125) return 4; // Premium campaigns
    if (trustScore >= 100) return 3; // Up to $3,000/month
    if (trustScore >= 75) return 2;  // Up to $1,500/month
    return 1; // Basic campaigns up to $500/month
  };

  const updateKyc = (kycData: any) => {
    if (!user) return;
    
    // Calculate trust score from KYC documents
    const baseScore = 50;
    const kycPoints = Object.values(kycData.documents).reduce((total: number, doc: any) => total + doc.points, 0);
    const newTrustScore = baseScore + kycPoints;
    const previousTrustScore = user.trustScore || 50;
    
    const newTier = getCampaignTier();
    
    // Determine trust badge based on score
    let trustBadge = 'Bronze';
    if (newTrustScore >= 150) trustBadge = 'Platinum';
    else if (newTrustScore >= 125) trustBadge = 'Gold';
    else if (newTrustScore >= 100) trustBadge = 'Silver';
    
    // Determine KYC status
    const uploadedDocs = Object.values(kycData.documents).filter((doc: any) => doc.uploaded).length;
    const verifiedDocs = Object.values(kycData.documents).filter((doc: any) => doc.verified).length;
    const previousVerifiedDocs = user.kyc ? Object.values(user.kyc.documents).filter((doc: any) => doc.verified).length : 0;
    
    let kycStatus = 'pending';
    if (verifiedDocs === 4) kycStatus = 'completed';
    else if (uploadedDocs > 0) kycStatus = 'in-progress';
    
    // Trigger KYC notifications based on progress
    setTimeout(() => {
      // Document verification notifications
      if (verifiedDocs > previousVerifiedDocs) {
        const newlyVerified = verifiedDocs - previousVerifiedDocs;
        if (verifiedDocs === 1) {
          triggerKycNotification('success', '✅ Identity verified! Keep going to unlock all features.');
        } else if (verifiedDocs === 2) {
          triggerKycNotification('success', '✅ Address verified! You\'re halfway there.');
        } else if (verifiedDocs === 3) {
          triggerKycNotification('success', '✅ Income verified! One more step to complete verification.');
            triggerKycNotification('success', '🎉 All features unlocked! You can now join and create Fund Circles!');
          triggerKycNotification('success', '🎉 Verification complete! You can now join Fund Circles and unlock all features!');
        }
      }
      
      // Trust score milestone notifications
      if (newTrustScore >= 100 && previousTrustScore < 100) {
        triggerKycNotification('success', '🎉 Congratulations! You\'ve unlocked campaign access with a Trust Score of 100+!');
      }
      
      // Badge upgrade notifications
      if (trustBadge !== (user.trustBadge || 'Bronze')) {
        triggerKycNotification('success', `🏆 Badge upgraded to ${trustBadge}! Your trust level has increased.`);
      }
      
      // Document submission notifications
      if (uploadedDocs > (user.kyc ? Object.values(user.kyc.documents).filter((doc: any) => doc.uploaded).length : 0)) {
        triggerKycNotification('info', '⚡ KYC document submitted and pending approval. We\'ll notify you once verified.');
      }
    }, 500);

    setUser({
      ...user,
      trustScore: newTrustScore,
      trustBadge,
      kycStatus,
      campaignTier: newTier,
      kyc: {
        ...kycData,
        status: kycStatus,
        trustScore: newTrustScore,
        completionPercentage: (uploadedDocs / 4) * 100
      }
    });
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateKyc,
    calculateTrustScore,
    getCampaignTier
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};