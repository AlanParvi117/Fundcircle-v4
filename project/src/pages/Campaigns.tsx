import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { useTransactions } from '../contexts/TransactionContext';
import CampaignJoinModal from '../components/CampaignJoinModal';
import { 
  Target, 
  Users, 
  Calendar, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Shield,
  TrendingUp,
  Star,
  Award,
  Lock,
  Unlock
} from 'lucide-react';

interface Campaign {
  _id: string;
  name: string;
  contributionAmount: number;
  duration: number;
  maxMembers: number;
  members: Member[];
  status: 'open' | 'active' | 'completed';
  securityDeposit: number;
  requiredTrustScore: number;
  rules: string;
  expectedReturns: string;
  requiredTier: number;
  nextPayoutDate?: string;
  createdAt: string;
  description: string;
  category: string;
}

interface Member {
  user: {
    _id: string;
    name: string;
    trustBadge: string;
  };
  status: 'active' | 'received' | 'pending' | 'defaulted';
  joinedAt: string;
  nextContributionDue?: string;
}

export default function Campaigns() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const { createTransaction } = useTransactions();

  const [activeTab, setActiveTab] = useState<'active' | 'available'>('active');
  const [activeCampaigns, setActiveCampaigns] = useState<Campaign[]>([]);
  const [availableCampaigns, setAvailableCampaigns] = useState<Campaign[]>([]);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [campaignToJoin, setCampaignToJoin] = useState<Campaign | null>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      // Mock data for development - replace with actual API calls
      const mockActiveCampaigns: Campaign[] = [
        {
          _id: '1',
          name: 'Emergency Fund Circle',
          contributionAmount: 500,
          duration: 12,
          maxMembers: 10,
          members: [
            { user: { _id: '1', name: 'John Doe', trustBadge: 'Gold' }, status: 'active', joinedAt: '2024-01-01' },
            { user: { _id: '2', name: 'Jane Smith', trustBadge: 'Silver' }, status: 'received', joinedAt: '2024-01-02' },
            { user: { _id: '3', name: 'Mike Johnson', trustBadge: 'Bronze' }, status: 'pending', joinedAt: '2024-01-03' },
            { user: { _id: '4', name: 'Sarah Wilson', trustBadge: 'Gold' }, status: 'active', joinedAt: '2024-01-04' },
            { user: { _id: '5', name: 'Tom Brown', trustBadge: 'Silver' }, status: 'active', joinedAt: '2024-01-05' },
            { user: { _id: '6', name: 'Lisa Davis', trustBadge: 'Platinum' }, status: 'active', joinedAt: '2024-01-06' },
            { user: { _id: '7', name: 'You', trustBadge: user ? user.trustBadge || 'Bronze' : 'Bronze' }, status: 'active', joinedAt: '2024-01-07' }
          ],
          status: 'active',
          securityDeposit: 250,
          requiredTrustScore: 50,
          rules: 'Monthly contribution of $500. Payout rotates monthly. Security deposit returned at campaign end.',
          requiredTier: 1,
          expectedReturns: '$5,000 lump sum when your turn comes',
          nextPayoutDate: '2024-02-15',
          createdAt: '2024-01-01',
          description: 'Build your emergency fund with trusted community members',
          category: 'Emergency Fund'
        },
        {
          _id: '2',
          name: 'Investment Growth Circle',
          contributionAmount: 1000,
          duration: 6,
          maxMembers: 6,
          members: [
            { user: { _id: '1', name: 'Alice Cooper', trustBadge: 'Platinum' }, status: 'received', joinedAt: '2024-01-10' },
            { user: { _id: '2', name: 'Bob Martin', trustBadge: 'Gold' }, status: 'active', joinedAt: '2024-01-11' },
            { user: { _id: '3', name: 'Carol White', trustBadge: 'Gold' }, status: 'pending', joinedAt: '2024-01-12' },
            { user: { _id: '4', name: 'David Lee', trustBadge: 'Silver' }, status: 'active', joinedAt: '2024-01-13' },
            { user: { _id: '5', name: 'Eva Green', trustBadge: 'Gold' }, status: 'active', joinedAt: '2024-01-14' },
            { user: { _id: '6', name: 'You', trustBadge: user ? user.trustBadge || 'Bronze' : 'Bronze' }, status: 'active', joinedAt: '2024-01-15' }
          ],
          status: 'active',
          securityDeposit: 500,
          requiredTrustScore: 100,
          rules: 'Monthly contribution of $1,000. Higher returns for experienced members. Strict payment schedule.',
          requiredTier: 2,
          expectedReturns: '$6,000 lump sum when your turn comes',
          nextPayoutDate: '2024-01-25',
          createdAt: '2024-01-10',
          description: 'Accelerated wealth building for serious investors',
          category: 'Investment'
        }
      ];

      const mockAvailableCampaigns: Campaign[] = [
        {
          _id: '3',
          name: 'Home Down Payment Fund',
          contributionAmount: 2000,
          duration: 24,
          maxMembers: 12,
          members: Array(8).fill(null).map((_, i) => ({
            user: { _id: `user-${i}`, name: `Member ${i + 1}`, trustBadge: ['Bronze', 'Silver', 'Gold'][i % 3] },
            status: 'active' as const,
            joinedAt: '2024-01-01'
          })),
          status: 'open',
          securityDeposit: 1000,
          requiredTrustScore: 150,
          rules: 'Monthly contribution of $2,000. Perfect for home buyers. 24-month commitment required.',
          requiredTier: 3,
          expectedReturns: '$24,000 lump sum for down payment',
          createdAt: '2024-01-12',
          description: 'Save for your dream home with like-minded future homeowners',
          category: 'Real Estate'
        },
        {
          _id: '4',
          name: 'Business Startup Circle',
          contributionAmount: 1500,
          duration: 18,
          maxMembers: 15,
          members: Array(11).fill(null).map((_, i) => ({
            user: { _id: `user-${i}`, name: `Entrepreneur ${i + 1}`, trustBadge: ['Silver', 'Gold', 'Platinum'][i % 3] },
            status: 'active' as const,
            joinedAt: '2024-01-01'
          })),
          status: 'open',
          securityDeposit: 750,
          requiredTrustScore: 120,
          rules: 'Monthly contribution of $1,500. For serious entrepreneurs. Business plan review required.',
          requiredTier: 2,
          expectedReturns: '$22,500 startup capital when your turn comes',
          createdAt: '2024-01-14',
          description: 'Fund your business dreams with fellow entrepreneurs',
          category: 'Business'
        },
        {
          _id: '5',
          name: 'Education Fund Circle',
          contributionAmount: 800,
          duration: 15,
          maxMembers: 8,
          members: Array(5).fill(null).map((_, i) => ({
            user: { _id: `user-${i}`, name: `Student ${i + 1}`, trustBadge: ['Bronze', 'Silver'][i % 2] },
            status: 'active' as const,
            joinedAt: '2024-01-01'
          })),
          status: 'open',
          securityDeposit: 400,
          requiredTrustScore: 75,
          rules: 'Monthly contribution of $800. Perfect for education expenses. Flexible payment options.',
          requiredTier: 1,
          expectedReturns: '$12,000 for education when your turn comes',
          createdAt: '2024-01-16',
          description: 'Invest in education and skill development',
          category: 'Education'
        }
      ];

      setActiveCampaigns(mockActiveCampaigns);
      setAvailableCampaigns(mockAvailableCampaigns);
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to load campaigns'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleJoinCampaign = async (campaign: Campaign) => {
    try {
      // Simulate API call to join campaign
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create transaction records for joining campaign
      await createTransaction({
        type: 'contribution',
        amount: campaign.contributionAmount,
        status: 'completed',
        description: `Initial contribution to ${campaign.name}`,
        campaignId: campaign._id,
        campaignName: campaign.name
      });

      await createTransaction({
        type: 'deposit-locked',
        amount: campaign.securityDeposit,
        status: 'completed',
        description: `Security deposit locked for ${campaign.name}`,
        campaignId: campaign._id,
        campaignName: campaign.name
      });

      // Update wallet balance (deduct contribution + lock security deposit)
      addNotification({
        type: 'success',
        message: `Successfully joined ${campaign.name}! $${campaign.contributionAmount} contributed and $${campaign.securityDeposit} locked as security deposit.`
      });

      // Move campaign from available to active
      setAvailableCampaigns(prev => prev.filter(c => c._id !== campaign._id));
      const updatedCampaign = {
        ...campaign,
        status: 'active' as const,
        members: [
          ...campaign.members,
          {
            user: { _id: user.id || '', name: user.name || '', trustBadge: user.trustBadge || 'Bronze' },
            status: 'active' as const,
            joinedAt: new Date().toISOString()
          }
        ]
      };
      setActiveCampaigns(prev => [...prev, updatedCampaign]);
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to join campaign. Please try again.'
      });
    }
  };

  const openJoinModal = (campaign: Campaign) => {
    // Check if user has sufficient trust score (KYC lock system)
    if ((user?.trustScore || 0) < 100) {
      addNotification({
        type: 'warning',
        message: '🔒 Complete KYC verification to unlock campaigns. You need a Trust Score of 100+ to join campaigns.'
      });
      return;
    }

    // Check if user meets basic requirements
    if (!user?.kyc || user.kyc.status === 'pending') {
      addNotification({
        type: 'warning',
        message: 'Please complete KYC verification before joining campaigns.'
      });
      return;
    }

    if ((user.campaignTier || 1) < (campaign.requiredTier || 1)) {
      addNotification({
        type: 'warning',
        message: `This campaign requires Tier ${campaign.requiredTier} access. Complete more KYC steps to unlock higher tiers.`
      });
      return;
    }

    setCampaignToJoin(campaign);
    setJoinModalOpen(true);
  };

  const closeJoinModal = () => {
    setJoinModalOpen(false);
    setCampaignToJoin(null);
  };

  const openCampaignDetails = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
  };

  const closeCampaignDetails = () => {
    setSelectedCampaign(null);
  };

  const getTrustBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'platinum': return 'text-purple-600 bg-purple-100';
      case 'gold': return 'text-yellow-600 bg-yellow-100';
      case 'silver': return 'text-gray-600 bg-gray-100';
      default: return 'text-orange-600 bg-orange-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received': return 'text-success-600 bg-success-100';
      case 'active': return 'text-primary-600 bg-primary-100';
      case 'pending': return 'text-warning-600 bg-warning-100';
      case 'defaulted': return 'text-error-600 bg-error-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'received': return <CheckCircle className="h-4 w-4" />;
      case 'active': return <Clock className="h-4 w-4" />;
      case 'pending': return <AlertTriangle className="h-4 w-4" />;
      case 'defaulted': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <p className="text-gray-500">Please log in to view campaigns</p>
        </div>
      </div>
    );
  }

  // Early return if user is null to satisfy TypeScript
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 p-6 space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Campaigns
          </h1>
          <p className="text-slate-300 mt-1 text-lg">Join funding circles and build wealth together</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50">
            <p className="text-sm text-slate-400">Your Trust Score</p>
            <div className="flex items-center">
              <Star className="h-6 w-6 text-yellow-400 mr-2" />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                {user.trustScore || 0}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="border-b border-slate-700/50"
      >
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('active')}
            className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
              activeTab === 'active'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            Active Campaigns ({activeCampaigns.length})
          </button>
          <button
            onClick={() => setActiveTab('available')}
            className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
              activeTab === 'available'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            Available Campaigns ({availableCampaigns.length})
          </button>
        </nav>
      </motion.div>

      {/* Content */}
      {selectedCampaign ? (
        <div className="space-y-6">
          {/* Back Button */}
          <button
            onClick={closeCampaignDetails}
            className="flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            ← Back to Campaigns
          </button>

          {/* Campaign Header */}
          <div className="card bg-gradient-to-r from-primary-500 to-primary-600 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedCampaign.name}</h2>
                <p className="text-primary-100 mt-1">{selectedCampaign.description}</p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white text-primary-600">
                <CheckCircle className="h-4 w-4 mr-1" />
                Active
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-primary-600 bg-opacity-50 rounded-lg">
                <DollarSign className="h-6 w-6 mx-auto mb-1" />
                <p className="text-xl font-bold">${selectedCampaign.contributionAmount}</p>
                <p className="text-sm text-primary-100">Monthly</p>
              </div>
              <div className="text-center p-3 bg-primary-600 bg-opacity-50 rounded-lg">
                <Calendar className="h-6 w-6 mx-auto mb-1" />
                <p className="text-xl font-bold">{selectedCampaign.duration}</p>
                <p className="text-sm text-primary-100">Months</p>
              </div>
              <div className="text-center p-3 bg-primary-600 bg-opacity-50 rounded-lg">
                <Users className="h-6 w-6 mx-auto mb-1" />
                <p className="text-xl font-bold">{selectedCampaign.members.length}</p>
                <p className="text-sm text-primary-100">Members</p>
              </div>
              <div className="text-center p-3 bg-primary-600 bg-opacity-50 rounded-lg">
                <Shield className="h-6 w-6 mx-auto mb-1" />
                <p className="text-xl font-bold">${selectedCampaign.securityDeposit}</p>
                <p className="text-sm text-primary-100">Deposit</p>
              </div>
            </div>
          </div>

          {/* Monthly Spin System */}
          <div className="card bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                  <div className="w-8 h-8 border-4 border-white rounded-full animate-spin border-t-transparent"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Monthly Spin System</h3>
                  <p className="text-gray-600">Fair random selection determines monthly winner</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Next Spin</p>
                <p className="text-lg font-bold text-orange-600">Feb 15, 2024</p>
                <p className="text-xs text-gray-500">3:00 PM EST</p>
              </div>
            </div>

            {/* Current Month Winner */}
            <div className="mb-6 p-4 bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-300 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">🏆</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-800">January 2024 Winner</p>
                    <p className="text-lg font-bold text-green-900">Jane Smith</p>
                    <p className="text-xs text-green-700">Won on Jan 15, 2024 at 3:00 PM EST</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-700">
                    ${(selectedCampaign.contributionAmount * selectedCampaign.members.length).toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600">Payout Amount</p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-200 text-green-800 mt-1">
                    ✅ Paid Out
                  </span>
                </div>
              </div>
            </div>

            {/* Spin Schedule */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* How It Works */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">How the Spin Works</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>Every 15th of the month at 3:00 PM EST</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>Only active members are eligible</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>Previous winners are excluded</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>Cryptographically secure random selection</span>
                  </div>
                </div>
              </div>

              {/* Your Chances */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Your Winning Chances</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                    <span className="text-sm font-medium text-gray-700">Current Odds</span>
                    <span className="text-lg font-bold text-primary-600">
                      1 in {selectedCampaign.members.filter(m => m.status === 'active' && m.status !== 'received').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                    <span className="text-sm font-medium text-gray-700">Eligible Members</span>
                    <span className="text-lg font-bold text-gray-900">
                      {selectedCampaign.members.filter(m => m.status === 'active' && m.status !== 'received').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <span className="text-sm font-medium text-green-800">Potential Winnings</span>
                    <span className="text-lg font-bold text-green-700">
                      ${(selectedCampaign.contributionAmount * selectedCampaign.members.length).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Spin History */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Spin History</h3>
            <div className="space-y-4">
              {/* January Spin */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">January 15, 2024</p>
                    <p className="text-sm text-gray-600">3:00 PM EST • 7 eligible members</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">Jane Smith</p>
                    <p className="text-sm text-green-600">Winner</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700">${(selectedCampaign.contributionAmount * selectedCampaign.members.length).toLocaleString()}</p>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Paid ✅
                    </span>
                  </div>
                </div>
              </div>

              {/* Upcoming Spins */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">February 15, 2024</p>
                    <p className="text-sm text-gray-600">3:00 PM EST • 6 eligible members</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">Pending</p>
                    <p className="text-sm text-blue-600">Next Spin</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-700">${(selectedCampaign.contributionAmount * selectedCampaign.members.length).toLocaleString()}</p>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <Clock className="h-3 w-3 mr-1" />
                      Upcoming
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">March 15, 2024</p>
                    <p className="text-sm text-gray-600">3:00 PM EST • 5 eligible members</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold text-gray-500">TBD</p>
                    <p className="text-sm text-gray-500">Future</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-600">${(selectedCampaign.contributionAmount * selectedCampaign.members.length).toLocaleString()}</p>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      Scheduled
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Payment Timeline */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Payment Timeline</h3>
            <div className="space-y-4">
              {selectedCampaign.members.map((member, index) => {
                const isCurrentUser = member.user.name === 'You' || member.user._id === user?.id;
                const payoutDate = new Date();
                payoutDate.setMonth(payoutDate.getMonth() + index);
                
                return (
                  <div key={member.user._id} className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                    isCurrentUser ? 'border-primary-200 bg-primary-50' : 'border-gray-200 bg-gray-50'
                  }`}>
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-4 ${
                        member.status === 'received' ? 'bg-success-500 text-white' :
                        member.status === 'active' ? 'bg-primary-500 text-white' :
                        'bg-gray-400 text-white'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <p className={`font-medium ${isCurrentUser ? 'text-primary-900' : 'text-gray-900'}`}>
                          {member.user.name} {isCurrentUser && '(You)'}
                        </p>
                        <p className="text-sm text-gray-500">
                          Joined {new Date(member.joinedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${(selectedCampaign.contributionAmount * selectedCampaign.members.length).toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          {payoutDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                      
                      <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(member.status)}`}>
                        {getStatusIcon(member.status)}
                        <span className="ml-1 capitalize">{member.status}</span>
                      </div>
                      
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTrustBadgeColor(member.user.trustBadge)}`}>
                        <Award className="h-3 w-3 mr-1" />
                        {member.user.trustBadge}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Campaign Rules */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Rules</h3>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{selectedCampaign.rules}</p>
            </div>
          </div>

          {/* Expected Returns */}
          <div className="card bg-gradient-to-r from-success-50 to-green-50 border-success-200">
            <div className="flex items-center">
              <TrendingUp className="h-6 w-6 text-success-600 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-success-800">Expected Returns</h3>
                <p className="text-success-700">{selectedCampaign.expectedReturns}</p>
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === 'active' ? (
        <div className="space-y-6">
          {activeCampaigns.length === 0 ? (
            <div className="relative">
              {/* KYC Lock Overlay */}
              {(user?.trustScore || 0) < 100 && (
                <div className="absolute inset-0 bg-slate-800/80 backdrop-blur-sm rounded-3xl z-10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Lock className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Complete KYC to Unlock</h3>
                    <p className="text-slate-300 mb-6">
                      You need a Trust Score of 100+ to join campaigns.<br />
                      Current Score: <span className="font-bold text-amber-400">{user?.trustScore || 0}/100</span>
                    </p>
                    <button
                      onClick={() => navigate('/kyc')}
                      className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:shadow-amber-500/50 transition-all"
                    >
                      Complete KYC Verification
                    </button>
                  </div>
                </div>
              )}
              
              <div className="text-center py-12">
                <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Campaigns</h3>
                <p className="text-gray-500 mb-4">You haven't joined any campaigns yet.</p>
                <button
                  onClick={() => setActiveTab('available')}
                  className="btn-primary"
                  disabled={(user?.trustScore || 0) < 100}
                >
                  Browse Available Campaigns
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => {
                return (
                  <div 
                    className="card hover:shadow-lg transition-all duration-200 border-l-4 border-l-primary-500 cursor-pointer"
                    onClick={() => openCampaignDetails(campaign)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{campaign.name}</h3>
                        <p className="text-gray-600 mt-1">{campaign.description}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success-100 text-success-800">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Active
                        </span>
                        <div className="text-primary-600">
                          →
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl">
                        <DollarSign className="h-5 w-5 text-primary-600 mx-auto mb-1" />
                        <p className="text-xl font-bold text-primary-600">${campaign.contributionAmount}</p>
                        <p className="text-sm text-primary-700">Monthly</p>
                      </div>
                      
                      <div className="text-center p-4 bg-gradient-to-br from-success-50 to-success-100 rounded-xl">
                        <Calendar className="h-5 w-5 text-success-600 mx-auto mb-1" />
                        <p className="text-xl font-bold text-success-600">{campaign.duration}</p>
                        <p className="text-sm text-success-700">Months</p>
                      </div>
                      
                      <div className="text-center p-4 bg-gradient-to-br from-warning-50 to-warning-100 rounded-xl">
                        <Users className="h-5 w-5 text-warning-600 mx-auto mb-1" />
                        <p className="text-xl font-bold text-warning-600">{campaign.members.length}</p>
                        <p className="text-sm text-warning-700">Members</p>
                      </div>
                      
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                        <Shield className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                        <p className="text-xl font-bold text-purple-600">${campaign.securityDeposit}</p>
                        <p className="text-sm text-purple-700">Deposit</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* KYC Lock Banner */}
          {(user?.trustScore || 0) < 100 && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl blur-lg opacity-30" />
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 border border-amber-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                      <Lock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">🔒 View Only Mode</h3>
                      <p className="text-slate-300">Complete KYC verification to join campaigns</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-400">{user?.trustScore || 0}/100</div>
                    <div className="text-sm text-slate-400">Trust Score</div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="bg-slate-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-amber-500 to-orange-500 h-3 rounded-full transition-all duration-1000" 
                      style={{ width: `${Math.min(((user?.trustScore || 0) / 100) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-slate-400">
                    <span>Need 100+ to unlock campaigns</span>
                    <button
                      onClick={() => navigate('/kyc')}
                      className="text-amber-400 hover:text-amber-300 font-medium"
                    >
                      Complete KYC →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          
          {availableCampaigns.length === 0 ? (
            <div className="text-center py-12">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Available Campaigns</h3>
              <p className="text-gray-500">All campaigns are currently full. Check back later!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {availableCampaigns.map((campaign) => (
                <div key={campaign._id} className="relative card hover:shadow-xl hover:scale-105 transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50">
                  {/* Lock Overlay for insufficient trust score */}
                  {(user?.trustScore || 0) < 100 && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm rounded-lg z-10 flex items-center justify-center">
                      <div className="text-center p-4">
                        <Lock className="h-8 w-8 text-amber-400 mx-auto mb-2" />
                        <p className="text-white font-semibold text-sm">Trust Score Required</p>
                        <p className="text-slate-300 text-xs">{user?.trustScore || 0}/100</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{campaign.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{campaign.description}</p>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800">
                        {campaign.category}
                      </span>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-green-100 to-green-200 text-green-800">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      Available
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg">
                      <DollarSign className="h-5 w-5 text-primary-600 mx-auto mb-1" />
                      <p className="text-lg font-bold text-primary-600">${campaign.contributionAmount}</p>
                      <p className="text-xs text-primary-700">Monthly</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-success-50 to-success-100 rounded-lg">
                      <Calendar className="h-5 w-5 text-success-600 mx-auto mb-1" />
                      <p className="text-lg font-bold text-success-600">{campaign.duration}</p>
                      <p className="text-xs text-success-700">Months</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600 font-medium">Members</span>
                      <span className="font-bold text-gray-900">{campaign.members.length}/{campaign.maxMembers}</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500" 
                        style={{ width: `${(campaign.members.length / campaign.maxMembers) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-1 text-xs text-gray-500">
                      <span>{Math.round((campaign.members.length / campaign.maxMembers) * 100)}% filled</span>
                      <span>{campaign.maxMembers - campaign.members.length} spots left</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded-lg">
                      <span className="text-gray-600 font-medium">Trust Score</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span className={`font-bold ${user && user.trustScore >= campaign.requiredTrustScore ? 'text-success-600' : 'text-error-600'}`}>
                          {campaign.requiredTrustScore}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded-lg">
                      <span className="text-gray-600 font-medium">Security Deposit</span>
                      <span className="font-bold text-gray-900">${campaign.securityDeposit}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-success-50 to-green-50 border border-success-200 rounded-lg mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <TrendingUp className="h-5 w-5 text-success-600 mr-2" />
                        <div>
                          <p className="text-sm font-medium text-success-800">Expected Returns</p>
                          <p className="text-xs text-success-600">When your turn comes</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-success-700">
                          ${(campaign.contributionAmount * campaign.maxMembers).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                      {campaign.maxMembers - campaign.members.length} spots remaining
                    </div>
                    <button
                      onClick={() => openJoinModal(campaign)}
                      className={`relative px-6 py-2 rounded-xl font-medium transition-all duration-200 shadow-lg ${
                        (user?.trustScore || 0) < 100
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : user?.kyc?.status === 'pending' || (user?.campaignTier || 1) < (campaign.requiredTier || 1)
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 hover:shadow-xl'
                      }`}
                      disabled={(user?.trustScore || 0) < 100 || user?.kyc?.status === 'pending' || (user?.campaignTier || 1) < (campaign.requiredTier || 1)}
                    >
                      {(user?.trustScore || 0) < 100 ? (
                        <div className="flex items-center">
                          <Lock className="h-4 w-4 mr-2" />
                          Trust Score {user?.trustScore || 0}/100
                        </div>
                      ) : user?.kyc?.status === 'pending' ? 'KYC Required' : 
                       (user?.campaignTier || 1) < (campaign.requiredTier || 1) ? `Tier ${campaign.requiredTier} Required` : 
                       (
                        <div className="flex items-center">
                          <Unlock className="h-4 w-4 mr-2" />
                          Join Campaign
                        </div>
                       )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Join Campaign Modal */}
      {campaignToJoin && (
        <CampaignJoinModal
          campaign={campaignToJoin}
          isOpen={joinModalOpen}
          onClose={closeJoinModal}
          onJoin={handleJoinCampaign}
        />
      )}
    </div>
    </div>
  );
}