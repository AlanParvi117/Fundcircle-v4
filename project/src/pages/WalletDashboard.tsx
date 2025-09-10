import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { 
  X, 
  Shield, 
  Star, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle,
  Award,
  Lock
} from 'lucide-react';

interface Campaign {
  _id: string;
  name: string;
  contributionAmount: number;
  duration: number;
  maxMembers: number;
  members: any[];
  status: string;
  securityDeposit: number;
  requiredTrustScore: number;
  requiredKycTier: string;
  rules: string;
  expectedReturns: string;
  description: string;
  category: string;
}

interface CampaignJoinModalProps {
  campaign: Campaign;
  isOpen: boolean;
  onClose: () => void;
  onJoin: (campaign: Campaign) => Promise<void>;
}

export default function CampaignJoinModal({ campaign, isOpen, onClose, onJoin }: CampaignJoinModalProps) {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [isJoining, setIsJoining] = useState(false);
  const [confirmationChecked, setConfirmationChecked] = useState(false);

  if (!isOpen || !user) return null;

  // Mock wallet balance - in real app this would come from API
  const mockBalance = 5420.50;
  const mockLockedBalance = 1200.00;
  const availableBalance = mockBalance - mockLockedBalance;

  // Calculate requirements
  const totalRequired = campaign.contributionAmount + campaign.securityDeposit;
  const hasEnoughBalance = availableBalance >= totalRequired;
  const hasRequiredTrustScore = user.trustScore >= campaign.requiredTrustScore;
  
  // Check KYC completion and campaign tier access
  const userTier = user.campaignTier || 1;
  const hasRequiredKyc = user.kyc?.status === 'completed' || user.kyc?.status === 'in-progress';
  const hasRequiredTier = userTier >= (campaign.requiredTier || 1);

  const canJoin = hasEnoughBalance && hasRequiredTrustScore && hasRequiredKyc && hasRequiredTier && confirmationChecked;

  const handleJoin = async () => {
    if (!canJoin) {
      addNotification({
        type: 'error',
        message: "Please ensure all requirements are met and confirm your understanding."
      });
      return;
    }

    setIsJoining(true);
    try {
      await onJoin(campaign);
      onClose();
    } catch (error) {
      // Error handling is done in parent component
    } finally {
      setIsJoining(false);
    }
  };

  const getKycTierColor = (tier: string) => {
    switch (tier.toLowerCase()) {
      case 'platinum': return 'text-purple-600 bg-purple-100';
      case 'gold': return 'text-yellow-600 bg-yellow-100';
      case 'silver': return 'text-gray-600 bg-gray-100';
      default: return 'text-orange-600 bg-orange-100';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Join Campaign</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Campaign Info */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">{campaign.name}</h3>
            <p className="text-gray-600 text-sm mb-4">{campaign.description}</p>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {campaign.category}
            </span>
          </div>

          {/* Requirements Section */}
          <div className="mb-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Campaign Requirements</h4>
            <div className="space-y-3">
              {/* Trust Score Requirement */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Trust Score</p>
                    <p className="text-xs text-gray-500">Minimum {campaign.requiredTrustScore} points required</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {hasRequiredTrustScore ? (
                    <CheckCircle className="h-5 w-5 text-success-500" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-error-500" />
                  )}
                  <span className={`ml-2 text-sm font-medium ${hasRequiredTrustScore ? 'text-success-600' : 'text-error-600'}`}>
                    {user.trustScore}/{campaign.requiredTrustScore}
                  </span>
                </div>
              </div>

              {/* KYC Tier Requirement */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-purple-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">KYC Status</p>
                    <p className="text-xs text-gray-500">KYC verification required</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {hasRequiredKyc ? (
                    <CheckCircle className="h-5 w-5 text-success-500" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-error-500" />
                  )}
                  <span className={`ml-2 text-sm font-medium ${hasRequiredKyc ? 'text-success-600' : 'text-error-600'}`}>
                    {user.kyc?.status || 'Pending'}
                  </span>
                </div>
              </div>

              {/* Campaign Tier Requirement */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Award className="h-5 w-5 text-blue-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Campaign Tier</p>
                    <p className="text-xs text-gray-500">Tier {campaign.requiredTier || 1} access required</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {hasRequiredTier ? (
                    <CheckCircle className="h-5 w-5 text-success-500" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-error-500" />
                  )}
                  <span className={`ml-2 text-sm font-medium ${hasRequiredTier ? 'text-success-600' : 'text-error-600'}`}>
                    Tier {userTier}
                  </span>
                </div>
              </div>

              {/* Balance Requirement */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-green-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Available Balance</p>
                    <p className="text-xs text-gray-500">
                      ${totalRequired} required (${campaign.contributionAmount} contribution + ${campaign.securityDeposit} deposit)
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  {hasEnoughBalance ? (
                    <CheckCircle className="h-5 w-5 text-success-500" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-error-500" />
                  )}
                  <span className={`ml-2 text-sm font-medium ${hasEnoughBalance ? 'text-success-600' : 'text-error-600'}`}>
                    ${availableBalance.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Security Deposit Warning */}
          <div className="mb-6 p-4 bg-warning-50 border border-warning-200 rounded-lg">
            <div className="flex items-start">
              <Shield className="h-5 w-5 text-warning-600 mt-0.5 mr-3" />
              <div>
                <h4 className="text-sm font-medium text-warning-800 mb-1">Security Deposit</h4>
                <p className="text-sm text-warning-700">
                  ${campaign.securityDeposit} will be reserved until the campaign ends to ensure all members fulfill their commitments.
                </p>
              </div>
            </div>
          </div>

          {/* Campaign Rules */}
          <div className="mb-6">
            <h4 className="text-md font-medium text-gray-900 mb-2">Campaign Rules</h4>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">{campaign.rules}</p>
            </div>
          </div>

          {/* Expected Returns */}
          <div className="mb-6 p-4 bg-success-50 border border-success-200 rounded-lg">
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-success-600 mr-3" />
              <div>
                <h4 className="text-sm font-medium text-success-800">Expected Returns</h4>
                <p className="text-sm text-success-700">{campaign.expectedReturns}</p>
              </div>
            </div>
          </div>

          {/* Confirmation Checkbox */}
          <div className="mb-6">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmationChecked}
                onChange={(e) => setConfirmationChecked(e.target.checked)}
                className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700">
                I confirm I understand the monthly contribution schedule and deposit lock.
              </span>
            </label>
          </div>

          {/* Error Messages */}
          {(!hasEnoughBalance || !hasRequiredTrustScore || !hasRequiredKyc || !hasRequiredTier) && (
            <div className="mb-6 p-4 bg-error-50 border border-error-200 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-error-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-error-800 mb-2">Requirements Not Met</h4>
                  <ul className="text-sm text-error-700 space-y-1">
                    {!hasRequiredTrustScore && (
                      <li>• Trust score too low (need {campaign.requiredTrustScore}, have {user.trustScore})</li>
                    )}
                    {!hasRequiredKyc && (
                      <li>• KYC verification incomplete (status: {user.kyc?.status || 'pending'})</li>
                    )}
                    {!hasRequiredTier && (
                      <li>• Campaign tier insufficient (need Tier {campaign.requiredTier || 1}, have Tier {userTier})</li>
                    )}
                    {!hasEnoughBalance && (
                      <li>• Insufficient balance (need ${totalRequired}, have ${availableBalance})</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleJoin}
              disabled={!canJoin || isJoining}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                canJoin
                  ? 'bg-primary-600 hover:bg-primary-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isJoining ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Joining...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Join Campaign
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}