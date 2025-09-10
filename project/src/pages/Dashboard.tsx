import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useWallet } from '../contexts/WalletContext';
import { useNotification } from '../contexts/NotificationContext';
import StripeCheckout from '../components/StripeCheckout';
import WithdrawModal from '../components/WithdrawModal';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, TrendingUp, Target, Plus, ArrowDownLeft, ArrowUpRight, Shield, Star, Calendar, Clock, CheckCircle, AlertTriangle, Bell, Zap, Gift, Users, Activity, Sparkles, Crown, Award, Rocket, PartyPopper, SettingsIcon as Confetti } from 'lucide-react';

// Helper function for trust badge colors
function getTrustBadgeColor(badge: string) {
  switch (badge?.toLowerCase()) {
    case 'platinum': return 'text-purple-600 bg-purple-100 border-purple-200';
    case 'gold': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
    case 'silver': return 'text-gray-600 bg-gray-100 border-gray-200';
    default: return 'text-orange-600 bg-orange-100 border-orange-200';
  }
}

// KYC Status Banner Component
interface KYCStatusBannerProps {
  user: any;
}

function KYCStatusBanner({ user }: KYCStatusBannerProps) {
  const [showUnlockCelebration, setShowUnlockCelebration] = useState(false);
  const isUnlocked = user.trustScore >= 100;
  const isJustUnlocked = isUnlocked && user.kyc?.status === 'completed';

  // Show celebration when features are unlocked
  React.useEffect(() => {
    if (isJustUnlocked) {
      setShowUnlockCelebration(true);
      setTimeout(() => setShowUnlockCelebration(false), 8000);
    }
  }, [isJustUnlocked]);

  return (
    <div className="relative">
      {/* Celebration Overlay */}
      <AnimatePresence>
        {showUnlockCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 z-20 flex items-center justify-center"
          >
            <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-1 rounded-3xl">
              <div className="bg-slate-900/95 backdrop-blur-xl rounded-3xl p-8 text-center">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <h3 className="text-2xl font-black text-white mb-2">Features Unlocked!</h3>
                <p className="text-emerald-300 mb-6">You can now join and create Fund Circles</p>
                <motion.button
                  onClick={() => window.location.href = '/campaigns'}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-2xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(16, 185, 129, 0.5)',
                      '0 0 40px rgba(16, 185, 129, 0.8)',
                      '0 0 20px rgba(16, 185, 129, 0.5)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="flex items-center">
                    <Rocket className="h-5 w-5 mr-2" />
                    Start Your First Circle
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main KYC Status Banner */}
      <div className="relative">
        {/* Not Started - Red/Orange */}
        {(user.trustScore <= 50 && user.kyc?.status === 'pending') && (
          <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl blur-lg opacity-30" />
        )}
        
        {/* In Progress - Amber */}
        {((user.trustScore > 50 && user.trustScore < 100) || user.kyc?.status === 'in-progress') && (
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-3xl blur-lg opacity-30" />
        )}
        
        {/* Completed/Unlocked - Green with Enhanced Glow */}
        {isUnlocked && (
          <motion.div 
            className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-lg opacity-40"
            animate={{ 
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.02, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        )}
        
        <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Not Started */}
              {(user.trustScore <= 50 && user.kyc?.status === 'pending') && (
                <>
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">KYC Not Completed</h3>
                    <p className="text-slate-300">Please upload your documents to start building your Trust Score</p>
                  </div>
                </>
              )}
              
              {/* In Progress */}
              {((user.trustScore > 50 && user.trustScore < 100) || (user.kyc?.status === 'in-progress' && user.trustScore < 100)) && (
                <>
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">⏳</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">KYC Under Review</h3>
                    <p className="text-slate-300">Your documents are being reviewed. Takes 1-2 business days</p>
                  </div>
                </>
              )}
              
              {/* Unlocked - Enhanced */}
              {isUnlocked && (
                <>
                  <motion.div 
                    className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center"
                    animate={{ 
                      boxShadow: [
                        '0 0 20px rgba(16, 185, 129, 0.5)',
                        '0 0 30px rgba(16, 185, 129, 0.8)',
                        '0 0 20px rgba(16, 185, 129, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-2xl">🎉</span>
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                      You're Verified! All Features Unlocked
                    </h3>
                    <p className="text-emerald-300">Ready to invest and join Fund Circles. Start your wealth journey!</p>
                  </div>
                </>
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-2" />
                  <span className="text-2xl font-bold text-white">{user.trustScore}</span>
                </div>
                <div className="text-sm text-slate-400">Trust Score</div>
              </div>
              
              <div className="text-right">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getTrustBadgeColor(user.trustBadge || 'Bronze')}`}>
                  <Award className="h-4 w-4 mr-1" />
                  {user.trustBadge || 'Bronze'}
                </div>
              </div>
              
              {/* Action Button */}
              <div>
                {(user.trustScore <= 50 && user.kyc?.status === 'pending') && (
                  <button
                    onClick={() => window.location.href = '/kyc'}
                    className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:shadow-red-500/50 transition-all"
                  >
                    Upload Documents
                  </button>
                )}
                
                {((user.trustScore > 50 && user.trustScore < 100) || (user.kyc?.status === 'in-progress' && user.trustScore < 100)) && (
                  <button
                    onClick={() => window.location.href = '/kyc'}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-bold rounded-xl shadow-lg hover:shadow-amber-500/50 transition-all"
                  >
                    View Progress
                  </button>
                )}
                
                {isUnlocked && (
                  <motion.button
                    onClick={() => window.location.href = '/campaigns'}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ 
                      boxShadow: [
                        '0 4px 20px rgba(16, 185, 129, 0.3)',
                        '0 8px 30px rgba(16, 185, 129, 0.5)',
                        '0 4px 20px rgba(16, 185, 129, 0.3)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="flex items-center">
                      <Rocket className="h-5 w-5 mr-2" />
                      Start Your First Circle
                    </div>
                  </motion.button>
                )}
              </div>
            </div>
          </div>
          
          {/* Progress Bar for Incomplete KYC */}
          {user.trustScore < 100 && (
            <div className="mt-4">
              <div className="bg-slate-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 h-3 rounded-full transition-all duration-1000" 
                  style={{ width: `${Math.min((user.trustScore / 100) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-400">
                <span>Need 100+ to unlock campaigns</span>
                <span>{user.trustScore}/100</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { balance, loading: walletLoading } = useWallet();
  const { addNotification } = useNotification();
  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState<string | null>(null);

  const getTrustBadgeColor = (badge: string) => {
    switch (badge?.toLowerCase()) {
      case 'platinum': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'gold': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'silver': return 'text-gray-600 bg-gray-100 border-gray-200';
      default: return 'text-orange-600 bg-orange-100 border-orange-200';
    }
  };

  // Premium alerts with enhanced styling
  const alerts = [
    {
      id: '1',
      type: 'kyc',
      icon: '🎉',
      title: 'KYC Verification Complete!',
      message: 'You can now join Fund Circles and access all premium features',
      amount: '+100 Trust Score',
      gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
      glowColor: 'rgba(16, 185, 129, 0.4)'
    },
    {
      id: '2',
      type: 'urgent',
      icon: '⚡',
      title: 'Document Verified',
      message: 'Identity verification approved - trust score increased',
      amount: '+25 Points',
      gradient: 'from-purple-400 via-pink-500 to-rose-500',
      glowColor: 'rgba(168, 85, 247, 0.4)'
    }
  ];

  // Enhanced campaign data
  const activeCampaigns = [
    {
      id: '1',
      name: 'Emergency Fund Circle',
      contributionAmount: 500,
      duration: 12,
      status: 'active',
      members: 7,
      userPosition: 2,
      completedPayments: 3,
      estimatedPayoutDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      estimatedPayoutAmount: 3500,
      healthStatus: 'healthy',
      category: 'Emergency',
      riskLevel: 'low',
      gradient: 'from-emerald-400 to-teal-500'
    },
    {
      id: '2',
      name: 'Investment Growth Circle',
      contributionAmount: 1000,
      duration: 6,
      status: 'active',
      members: 6,
      userPosition: 3,
      completedPayments: 2,
      estimatedPayoutDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      estimatedPayoutAmount: 6000,
      healthStatus: 'pending',
      category: 'Investment',
      riskLevel: 'medium',
      gradient: 'from-blue-400 to-indigo-500'
    }
  ];

  // Enhanced recent transactions
  const recentTransactions = [
    {
      id: '1',
      type: 'payout',
      amount: 6000,
      description: 'Monthly payout received',
      date: '2024-01-20T10:30:00Z',
      status: 'completed',
      campaignName: 'Investment Growth Circle',
      icon: TrendingUp,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10'
    },
    {
      id: '2',
      type: 'contribution',
      amount: 1000,
      description: 'Monthly contribution',
      date: '2024-01-18T09:00:00Z',
      status: 'completed',
      campaignName: 'Investment Growth Circle',
      icon: ArrowUpRight,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10'
    },
    {
      id: '3',
      type: 'deposit-locked',
      amount: 500,
      description: 'Security deposit locked',
      date: '2024-01-15T14:20:00Z',
      status: 'completed',
      campaignName: 'Emergency Fund Circle',
      icon: Shield,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10'
    }
  ];

  const handleTopUpSuccess = (amount: number) => {
    setShowConfirmation(`$${amount.toFixed(2)} added to wallet ✅`);
    setTimeout(() => setShowConfirmation(null), 3000);
    addNotification({
      type: 'success',
      message: `Successfully added $${amount.toFixed(2)} to your wallet!`
    });
  };

  const handleWithdrawSuccess = (amount: number) => {
    setShowConfirmation(`$${amount.toFixed(2)} withdrawal initiated ✅`);
    setTimeout(() => setShowConfirmation(null), 3000);
    addNotification({
      type: 'success',
      message: `Withdrawal of $${amount.toFixed(2)} initiated successfully!`
    });
  };

  // Calculate percentages for circular progress
  const totalBalance = (balance.availableBalance || 0) + (balance.lockedBalance || 0);
  const availablePercentage = totalBalance > 0 ? ((balance.availableBalance || 0) / totalBalance) * 100 : 0;
  const lockedPercentage = totalBalance > 0 ? ((balance.lockedBalance || 0) / totalBalance) * 100 : 0;

  // Orbiting stats data
  const orbitingStats = [
    {
      id: 'trust',
      icon: Star,
      label: 'Trust Score',
      sublabel: 'Current Level',
      value: user?.trustScore || 0,
      position: { top: '20%', left: '10%' },
      delay: 0.2,
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      id: 'campaigns',
      icon: Target,
      label: 'Active Circles',
      sublabel: 'Participating',
      value: activeCampaigns.length,
      position: { top: '20%', right: '10%' },
      delay: 0.4,
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      id: 'earnings',
      icon: TrendingUp,
      label: 'Total Earned',
      sublabel: 'This Year',
      value: '$12,500',
      position: { bottom: '20%', left: '10%' },
      delay: 0.6,
      gradient: 'from-emerald-400 to-teal-500'
    },
    {
      id: 'next-payout',
      icon: Calendar,
      label: 'Next Payout',
      sublabel: 'Expected',
      value: '15 days',
      position: { bottom: '20%', right: '10%' },
      delay: 0.8,
      gradient: 'from-blue-400 to-indigo-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-900 to-slate-900" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      
      {/* KYC Status Banner */}
      {user && <KYCStatusBanner user={user} />}

      <div className="relative z-10 p-6 space-y-12">
        {/* Premium Welcome Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Sparkles className="h-8 w-8 text-cyan-400" />
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Welcome back, {user?.name || 'User'}
            </h1>
            <Sparkles className="h-8 w-8 text-pink-400" />
          </div>
          <p className="text-xl text-slate-300 font-light">Your wealth is growing beautifully</p>
        </motion.div>

        {/* Premium Circular Wallet Widget */}
        <div className="relative flex justify-center items-center py-20 mb-16">
          {/* Central Balance Widget */}
          <motion.div
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Outer Glow Ring */}
            <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-2xl animate-pulse" />
            
            {/* Main Balance Circle */}
            <div className="relative w-80 h-80">
              {/* Background Circle with Premium Gradient */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 shadow-2xl border border-slate-600/50" />
              
              {/* Locked Balance Ring (Outer) */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="lockedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                  <filter id="lockedGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#lockedGradient)"
                  strokeWidth="6"
                  strokeDasharray={`${lockedPercentage * 2.83} 283`}
                  strokeLinecap="round"
                  className="transition-all duration-3000 ease-out"
                  filter="url(#lockedGlow)"
                />
              </svg>
              
              {/* Available Balance Ring (Inner) */}
              <svg className="absolute inset-6 w-68 h-68 transform -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="availableGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <filter id="availableGlow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#availableGradient)"
                  strokeWidth="8"
                  strokeDasharray={`${availablePercentage * 2.51} 251`}
                  strokeLinecap="round"
                  className="transition-all duration-3000 ease-out"
                  filter="url(#availableGlow)"
                />
              </svg>
              
              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <motion.div
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(59, 130, 246, 0.3)',
                      '0 0 40px rgba(59, 130, 246, 0.6)',
                      '0 0 20px rgba(59, 130, 246, 0.3)'
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="mb-4"
                >
                  <p className="text-sm text-cyan-300 mb-2 font-medium">Total Portfolio</p>
                  <p className="text-4xl font-black bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                    ${totalBalance.toLocaleString()}
                  </p>
                </motion.div>
                
                <div className="flex space-x-3 mt-6">
                  <motion.button
                    onClick={() => setTopUpModalOpen(true)}
                    className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full shadow-lg hover:shadow-emerald-500/50 transition-all"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Plus className="h-5 w-5" />
                  </motion.button>
                  <motion.button
                    onClick={() => setWithdrawModalOpen(true)}
                    className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full shadow-lg hover:shadow-blue-500/50 transition-all"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowDownLeft className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </div>
            
            {/* Premium Balance Legend */}
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-8 text-sm">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mr-3 shadow-lg shadow-emerald-400/50" />
                <span className="text-emerald-200 font-medium">Available: ${(balance.availableBalance || 0).toLocaleString()}</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full mr-3 shadow-lg shadow-amber-400/50" />
                <span className="text-amber-200 font-medium">Secured: ${(balance.lockedBalance || 0).toLocaleString()}</span>
              </div>
            </div>
          </motion.div>

          {/* Premium Orbiting Stats */}
        </div>

        {/* Premium Active Campaigns */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  Active Campaigns
                </h3>
                <p className="text-slate-400">Your wealth-building journey</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700/50">
              <Activity className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-slate-300">{activeCampaigns.length} Active</span>
            </div>
          </div>
          
          {activeCampaigns.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/30 rounded-3xl border border-slate-700/50">
              <Target className="h-16 w-16 text-slate-500 mx-auto mb-6" />
              <h4 className="text-2xl font-bold text-white mb-4">No Active Campaigns</h4>
              <p className="text-slate-400 text-lg">Join a campaign to start building wealth together</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {activeCampaigns.map((campaign, index) => {
                const progressPercentage = (campaign.completedPayments / campaign.duration) * 100;
                const isPayoutSoon = campaign.userPosition <= 2;
                
                return (
                  <motion.div 
                    key={campaign.id} 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -8 }}
                    className="relative group"
                  >
                    {/* Card Glow Effect */}
                    <div className={`absolute -inset-1 bg-gradient-to-r ${campaign.gradient} rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity`} />
                    
                    {/* Main Card */}
                    <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 shadow-2xl">
                      {/* Queue Position Badge */}
                      <div className="absolute -top-4 -right-4 z-10">
                        <motion.div 
                          className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-lg shadow-2xl ${
                            isPayoutSoon 
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                              : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                          }`}
                          animate={isPayoutSoon ? { 
                            boxShadow: [
                              '0 0 20px rgba(16, 185, 129, 0.5)',
                              '0 0 40px rgba(16, 185, 129, 0.8)',
                              '0 0 20px rgba(16, 185, 129, 0.5)'
                            ]
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          #{campaign.userPosition}
                        </motion.div>
                      </div>

                      {/* Health Shield */}
                      <div className="absolute -top-4 -left-4 z-10">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-2xl ${
                          campaign.healthStatus === 'healthy' 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                            : campaign.healthStatus === 'pending'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                            : 'bg-gradient-to-r from-red-500 to-pink-500'
                        }`}>
                          <Shield className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      {/* Campaign Progress Circle */}
                      <div className="flex items-center justify-center mb-8">
                        <div className="relative w-48 h-48">
                          {/* Background Circle */}
                          <div className="absolute inset-0 rounded-full bg-slate-700/50" />
                          
                          {/* Progress Ring */}
                          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <defs>
                              <linearGradient id={`campaignGradient${campaign.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor={isPayoutSoon ? "#10b981" : "#3b82f6"} />
                                <stop offset="100%" stopColor={isPayoutSoon ? "#059669" : "#1d4ed8"} />
                              </linearGradient>
                              <filter id={`campaignGlow${campaign.id}`}>
                                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                                <feMerge> 
                                  <feMergeNode in="coloredBlur"/>
                                  <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                              </filter>
                            </defs>
                            <circle
                              cx="50"
                              cy="50"
                              r="40"
                              fill="none"
                              stroke="#374151"
                              strokeWidth="6"
                            />
                            <circle
                              cx="50"
                              cy="50"
                              r="40"
                              fill="none"
                              stroke={`url(#campaignGradient${campaign.id})`}
                              strokeWidth="6"
                              strokeDasharray={`${progressPercentage * 2.51} 251`}
                              strokeLinecap="round"
                              className="transition-all duration-3000 ease-out"
                              filter={`url(#campaignGlow${campaign.id})`}
                            />
                          </svg>
                          
                          {/* Center Content */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                            <h4 className="text-lg font-bold text-white mb-2 leading-tight">{campaign.name}</h4>
                            <div className={`text-2xl font-black bg-gradient-to-r ${campaign.gradient} bg-clip-text text-transparent mb-1`}>
                              ${campaign.contributionAmount}
                            </div>
                            <p className="text-xs text-slate-400">per month</p>
                          </div>
                          
                          {/* Progress Percentage Badge */}
                          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
                            <div className="bg-slate-800 px-4 py-2 rounded-full shadow-xl border border-slate-600">
                              <span className="text-sm font-bold text-white">{Math.round(progressPercentage)}%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Campaign Stats Grid */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                          <p className="text-lg font-bold text-emerald-400">{campaign.completedPayments}</p>
                          <p className="text-xs text-slate-400">Completed</p>
                        </div>
                        <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                          <p className="text-lg font-bold text-blue-400">{campaign.members}</p>
                          <p className="text-xs text-slate-400">Members</p>
                        </div>
                        <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                          <p className="text-lg font-bold text-purple-400">{campaign.duration}</p>
                          <p className="text-xs text-slate-400">Months</p>
                        </div>
                      </div>

                      {/* Estimated Payout Badge */}
                      <motion.div 
                        className={`w-full p-4 rounded-2xl text-center font-bold shadow-xl ${
                          isPayoutSoon 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' 
                            : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                        }`}
                        animate={isPayoutSoon ? { 
                          boxShadow: [
                            '0 0 20px rgba(16, 185, 129, 0.5)',
                            '0 0 40px rgba(16, 185, 129, 0.8)',
                            '0 0 20px rgba(16, 185, 129, 0.5)'
                          ]
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="flex items-center justify-center space-x-3">
                          <Calendar className="h-5 w-5" />
                          <div>
                            <div className="text-sm opacity-90">Estimated Payout</div>
                            <div className="text-xl font-black">${campaign.estimatedPayoutAmount.toLocaleString()}</div>
                            <div className="text-sm opacity-90">
                              {campaign.estimatedPayoutDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Premium Recent Activity */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative"
        >
          {/* Section Header */}
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                Recent Activity
              </h3>
              <p className="text-slate-400">Your latest transactions</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {recentTransactions.map((transaction, index) => (
              <motion.div 
                key={transaction.id} 
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.02, x: 8 }}
                className="group relative"
              >
                {/* Transaction Card */}
                <div className="flex items-center justify-between p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-xl group-hover:bg-slate-800/70 transition-all">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 ${transaction.bgColor} rounded-xl`}>
                      <transaction.icon className={`h-6 w-6 ${transaction.color}`} />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg">{transaction.description}</p>
                      <p className="text-slate-400">
                        {transaction.campaignName} • {new Date(transaction.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-black ${transaction.color} mb-1`}>
                      {transaction.type === 'contribution' || transaction.type === 'deposit-locked' ? '-' : '+'}
                      ${transaction.amount.toLocaleString()}
                    </p>
                    <div className="flex items-center justify-end">
                      <CheckCircle className="h-5 w-5 text-emerald-400" />
                      <span className="text-sm text-emerald-400 ml-2 font-medium">Completed</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <StripeCheckout
        isOpen={topUpModalOpen}
        onClose={() => setTopUpModalOpen(false)}
        onSuccess={handleTopUpSuccess}
      />

      <WithdrawModal
        isOpen={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
        availableBalance={balance.availableBalance || 0}
        onSuccess={handleWithdrawSuccess}
      />
    </div>
  );
}