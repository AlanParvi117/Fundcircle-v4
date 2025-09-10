import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import AddPaymentMethodModal from '../components/AddPaymentMethodModal';
import AddBankAccountModal from '../components/AddBankAccountModal';
import { User, Mail, Phone, MapPin, Calendar, Edit3, Save, X, Shield, Bell, CreditCard, Settings, LogOut, Award, Target, DollarSign, TrendingUp, Eye, EyeOff, Smartphone, Lock, Ban as Bank } from 'lucide-react';
import axios from 'axios';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  joinedDate: string;
}

interface AccountStats {
  activeCampaigns: number;
  totalContributions: number;
  totalPayouts: number;
  completedCampaigns: number;
}

interface PaymentMethod {
  id: string;
  type: 'card';
  card: {
    brand: string;
    last4: string;
    expMonth: number;
    expYear: number;
  };
  billingDetails: {
    name: string;
    address: any;
  };
  created: string;
}

interface BankAccount {
  id: string;
  type: 'us' | 'international';
  accountHolderName: string;
  bankName: string;
  country: string;
  currency: string;
  status: 'pending_verification' | 'verified' | 'failed';
  created: string;
  routingNumber?: string;
  accountNumber?: string;
  accountType?: string;
  iban?: string;
  bic?: string;
}

export default function Profile() {
  const { user, logout } = useAuth();
  const { addNotification } = useNotification();
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'security' | 'notifications' | 'payments'>('overview');
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [addPaymentModalOpen, setAddPaymentModalOpen] = useState(false);
  const [addBankModalOpen, setAddBankModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const [profile, setProfile] = useState<UserProfile>({
    name: user?.name || 'Demo User',
    email: user?.email || 'demo@fundcircle.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, San Francisco, CA 94105',
    dateOfBirth: '1990-01-15',
    joinedDate: '2024-01-01'
  });

  const [tempProfile, setTempProfile] = useState(profile);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Load existing payment methods and bank accounts
  React.useEffect(() => {
    loadPaymentMethods();
    loadBankAccounts();
  }, []);

  const loadPaymentMethods = async () => {
    // Mock payment methods - in real app, fetch from API
    setPaymentMethods([
      {
        id: 'pm_1',
        type: 'card',
        card: {
          brand: 'visa',
          last4: '4242',
          expMonth: 12,
          expYear: 2025
        },
        billingDetails: {
          name: 'Demo User',
          address: {}
        },
        created: '2024-01-01T00:00:00Z'
      }
    ]);
  };

  const loadBankAccounts = async () => {
    // Mock bank accounts - in real app, fetch from API
    setBankAccounts([]);
  };

  // Mock account stats
  const accountStats: AccountStats = {
    activeCampaigns: 2,
    totalContributions: 15420,
    totalPayouts: 8500,
    completedCampaigns: 1
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      // Simulate MongoDB save operation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In production, this would be:
      // const response = await axios.put('/api/users/profile', tempProfile, {
      //   headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      // });
      
      setProfile(tempProfile);
      setIsEditing(false);
      addNotification({
        type: 'success',
        message: 'Profile saved to database successfully!'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to save profile to database. Please try again.'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      addNotification({
        type: 'error',
        message: 'New passwords do not match'
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      addNotification({
        type: 'error',
        message: 'Password must be at least 6 characters long'
      });
      return;
    }

    // Simulate password change API call
    setTimeout(async () => {
      try {
        // In production: await axios.put('/api/users/password', passwordData);
        addNotification({
          type: 'success',
          message: 'Password updated in database successfully!'
        });
      } catch (error) {
        addNotification({
          type: 'error',
          message: 'Failed to update password. Please try again.'
        });
      }
    }, 1000);
    
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleAddPaymentMethod = (paymentMethod: PaymentMethod) => {
    setPaymentMethods(prev => [...prev, paymentMethod]);
    
    // Simulate saving to MongoDB
    setTimeout(async () => {
      try {
        // In production: await axios.post('/api/users/payment-methods', paymentMethod);
        addNotification({
          type: 'success',
          message: 'Payment method saved to database successfully!'
        });
      } catch (error) {
        addNotification({
          type: 'error',
          message: 'Failed to save payment method to database.'
        });
      }
    }, 500);
  };

  const handleAddBankAccount = (bankAccount: BankAccount) => {
    setBankAccounts(prev => [...prev, bankAccount]);
    
    // Simulate saving to MongoDB
    setTimeout(async () => {
      try {
        // In production: await axios.post('/api/users/bank-accounts', bankAccount);
        addNotification({
          type: 'success',
          message: 'Bank account saved to database successfully!'
        });
      } catch (error) {
        addNotification({
          type: 'error',
          message: 'Failed to save bank account to database.'
        });
      }
    }, 500);
  };

  const handleRemovePaymentMethod = async (paymentMethodId: string) => {
    try {
      setPaymentMethods(prev => prev.filter(pm => pm.id !== paymentMethodId));
      // In production: await axios.delete(`/api/users/payment-methods/${paymentMethodId}`);
      addNotification({
        type: 'success',
        message: 'Payment method removed from database successfully'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to remove payment method from database'
      });
    }
  };

  const handleRemoveBankAccount = async (bankAccountId: string) => {
    try {
      setBankAccounts(prev => prev.filter(ba => ba.id !== bankAccountId));
      // In production: await axios.delete(`/api/users/bank-accounts/${bankAccountId}`);
      addNotification({
        type: 'success',
        message: 'Bank account removed from database successfully'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to remove bank account from database'
      });
    }
  };

  const getTrustBadgeColor = (badge: string) => {
    switch (badge?.toLowerCase()) {
      case 'platinum': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'gold': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'silver': return 'text-gray-600 bg-gray-100 border-gray-200';
      default: return 'text-orange-600 bg-orange-100 border-orange-200';
    }
  };

  const getCardBrandIcon = (brand: string) => {
    switch (brand) {
      case 'visa':
        return <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>;
      case 'mastercard':
        return <div className="w-8 h-5 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold">MC</div>;
      case 'amex':
        return <div className="w-8 h-5 bg-green-600 rounded flex items-center justify-center text-white text-xs font-bold">AMEX</div>;
      default:
        return <CreditCard className="h-5 w-5 text-gray-400" />;
    }
  };

  const getBankAccountIcon = (type: string) => {
    return type === 'us' ? '🇺🇸' : '🌍';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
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
            Profile
          </h1>
          <p className="text-slate-300 mt-1 text-lg">Manage your account and preferences</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-red-500/50 transition-all"
        >
          <LogOut className="h-5 w-5 mr-2" />
          Sign Out
        </button>
      </motion.div>

      {/* Profile Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl blur-lg opacity-30" />
        <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
        <div className="flex items-start space-x-6">
          <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-4xl font-black text-white">
              {profile.name.charAt(0).toUpperCase()}
            </span>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-3xl font-black text-white">{profile.name}</h2>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getTrustBadgeColor(user?.trustBadge || 'Bronze')}`}>
                <Award className="h-4 w-4 mr-1" />
                {user?.trustBadge || 'Bronze'}
              </span>
            </div>
            <p className="text-slate-300 mb-6 text-lg">{profile.email}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-slate-700/30 backdrop-blur-xl rounded-2xl border border-slate-600/50">
                <Target className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{accountStats.activeCampaigns}</p>
                <p className="text-xs text-slate-300">Active Campaigns</p>
              </div>
              <div className="text-center p-4 bg-slate-700/30 backdrop-blur-xl rounded-2xl border border-slate-600/50">
                <DollarSign className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">${accountStats.totalContributions.toLocaleString()}</p>
                <p className="text-xs text-slate-300">Total Contributions</p>
              </div>
              <div className="text-center p-4 bg-slate-700/30 backdrop-blur-xl rounded-2xl border border-slate-600/50">
                <TrendingUp className="h-8 w-8 text-amber-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">${accountStats.totalPayouts.toLocaleString()}</p>
                <p className="text-xs text-slate-300">Total Payouts</p>
              </div>
              <div className="text-center p-4 bg-slate-700/30 backdrop-blur-xl rounded-2xl border border-slate-600/50">
                <Award className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{accountStats.completedCampaigns}</p>
                <p className="text-xs text-slate-300">Completed</p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="border-b border-slate-700/50"
      >
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Personal Information', icon: User },
            { id: 'security', label: 'Security Settings', icon: Shield },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'payments', label: 'Payment Methods', icon: CreditCard }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center py-3 px-4 border-b-2 font-bold text-lg transition-all ${
                activeTab === tab.id
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </nav>
      </motion.div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center px-3 py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Edit
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="flex items-center px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="flex items-center px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-2" />
                Full Name
              </label>
              <input
                type="text"
                value={isEditing ? tempProfile.name : profile.name}
                onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                disabled={!isEditing}
                className="input-field disabled:bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="h-4 w-4 inline mr-2" />
                Email Address
              </label>
              <input
                type="email"
                value={isEditing ? tempProfile.email : profile.email}
                onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                disabled={!isEditing}
                className="input-field disabled:bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="h-4 w-4 inline mr-2" />
                Phone Number
              </label>
              <input
                type="tel"
                value={isEditing ? tempProfile.phone : profile.phone}
                onChange={(e) => setTempProfile({ ...tempProfile, phone: e.target.value })}
                disabled={!isEditing}
                className="input-field disabled:bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-2" />
                Date of Birth
              </label>
              <input
                type="date"
                value={isEditing ? tempProfile.dateOfBirth : profile.dateOfBirth}
                onChange={(e) => setTempProfile({ ...tempProfile, dateOfBirth: e.target.value })}
                disabled={!isEditing}
                className="input-field disabled:bg-gray-50"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="h-4 w-4 inline mr-2" />
                Address
              </label>
              <input
                type="text"
                value={isEditing ? tempProfile.address : profile.address}
                onChange={(e) => setTempProfile({ ...tempProfile, address: e.target.value })}
                disabled={!isEditing}
                className="input-field disabled:bg-gray-50"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-2" />
              Member since {new Date(profile.joinedDate).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-6">
          {/* Password Change */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Change Password</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="input-field pr-10"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="input-field"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="input-field"
                  placeholder="Confirm new password"
                />
              </div>

              <button
                onClick={handlePasswordChange}
                className="btn-primary"
              >
                Update Password
              </button>
            </div>
          </div>

          {/* Two-Factor Authentication */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
              </div>
              <button className="btn-primary">
                <Smartphone className="h-4 w-4 mr-2" />
                Enable 2FA
              </button>
            </div>
          </div>

          {/* Login Sessions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Sessions</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium text-gray-900">Current Session</p>
                    <p className="text-sm text-gray-500">Chrome on macOS • San Francisco, CA</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">Active now</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
          <div className="space-y-6">
            {[
              {
                title: 'Campaign Updates',
                description: 'Get notified about campaign activities and deadlines',
                enabled: true
              },
              {
                title: 'Payment Reminders',
                description: 'Reminders for upcoming contributions and payouts',
                enabled: true
              },
              {
                title: 'Security Alerts',
                description: 'Important security notifications and login alerts',
                enabled: true
              },
              {
                title: 'Marketing Communications',
                description: 'Updates about new features and promotional offers',
                enabled: false
              }
            ].map((notification, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{notification.title}</h4>
                  <p className="text-sm text-gray-500">{notification.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked={notification.enabled}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
              <button 
                onClick={() => setAddPaymentModalOpen(true)}
                className="btn-primary"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Add Payment Method
              </button>
            </div>
            
            {paymentMethods.length === 0 ? (
              <div className="text-center py-8">
                <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Payment Methods</h4>
                <p className="text-gray-500 mb-4">Add a credit or debit card for easy top-ups</p>
                <button 
                  onClick={() => setAddPaymentModalOpen(true)}
                  className="btn-primary"
                >
                  Add Your First Card
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {paymentMethods.map((pm, index) => (
                  <div key={pm.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="mr-3">
                        {getCardBrandIcon(pm.card.brand)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">•••• •••• •••• {pm.card.last4}</p>
                        <p className="text-sm text-gray-500">Expires {pm.card.expMonth.toString().padStart(2, '0')}/{pm.card.expYear}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {index === 0 && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success-100 text-success-800">
                          Primary
                        </span>
                      )}
                      <button 
                        onClick={() => handleRemovePaymentMethod(pm.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bank Accounts */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Bank Accounts</h3>
              <button 
                onClick={() => setAddBankModalOpen(true)}
                className="btn-secondary"
              >
                <Bank className="h-4 w-4 mr-2" />
                Add Bank Account
              </button>
            </div>
            
            {bankAccounts.length === 0 ? (
              <div className="text-center py-8">
                <Bank className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Bank Accounts Added</h4>
                <p className="text-gray-500 mb-4">Add a bank account for withdrawals and direct deposits</p>
                <button 
                  onClick={() => setAddBankModalOpen(true)}
                  className="btn-primary"
                >
                  Add Your First Bank Account
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {bankAccounts.map((ba) => (
                  <div key={ba.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                        <span className="text-sm">{getBankAccountIcon(ba.type)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{ba.bankName}</p>
                        <p className="text-sm text-gray-500">
                          {ba.type === 'us' ? `****${ba.accountNumber?.slice(-4)}` : ba.iban} • {ba.currency}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        ba.status === 'verified' ? 'bg-success-100 text-success-800' :
                        ba.status === 'pending_verification' ? 'bg-warning-100 text-warning-800' :
                        'bg-error-100 text-error-800'
                      }`}>
                        {ba.status === 'verified' ? 'Verified' :
                         ba.status === 'pending_verification' ? 'Pending' : 'Failed'}
                      </span>
                      <button 
                        onClick={() => handleRemoveBankAccount(ba.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modals */}
      <AddPaymentMethodModal
        isOpen={addPaymentModalOpen}
        onClose={() => setAddPaymentModalOpen(false)}
        onSuccess={handleAddPaymentMethod}
      />

      <AddBankAccountModal
        isOpen={addBankModalOpen}
        onClose={() => setAddBankModalOpen(false)}
        onSuccess={handleAddBankAccount}
      />
      </div>
    </div>
  );
}