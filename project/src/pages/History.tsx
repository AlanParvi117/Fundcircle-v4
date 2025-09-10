import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTransactions } from '../contexts/TransactionContext';
import { 
  History as HistoryIcon, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  Target,
  Shield,
  CheckCircle,
  Clock,
  AlertTriangle,
  Filter,
  Calendar,
  DollarSign,
  TrendingUp
} from 'lucide-react';

interface Transaction {
  id: string;
  type: 'top-up' | 'contribution' | 'payout' | 'withdraw' | 'deposit-locked' | 'deposit-released';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  description: string;
  date: string;
  campaignName?: string;
  reference?: string;
}

interface Notification {
  id: string;
  type: 'contribution' | 'payout' | 'campaign' | 'security' | 'system';
  title: string;
  message: string;
  date: string;
  read: boolean;
  actionUrl?: string;
}

export default function History() {
  const { user } = useAuth();
  const { transactions: realTransactions, loading: transactionsLoading } = useTransactions();
  const [activeTab, setActiveTab] = useState<'transactions' | 'notifications'>('transactions');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'payout',
        title: 'Payout Received! 🎉',
        message: 'You received $6,000 from Investment Growth Circle. The funds have been added to your wallet.',
        date: '2024-01-20T10:30:00Z',
        read: false,
        actionUrl: '/dashboard'
      },
      {
        id: '2',
        type: 'contribution',
        title: 'Contribution Due Reminder',
        message: 'Your monthly contribution of $500 for Emergency Fund Circle is due in 3 days (Feb 15th).',
        date: '2024-01-18T09:00:00Z',
        read: false,
        actionUrl: '/campaigns'
      },
      {
        id: '3',
        type: 'campaign',
        title: 'New Campaign Available',
        message: 'Home Down Payment Fund is now accepting members. Only 4 spots remaining!',
        date: '2024-01-16T14:30:00Z',
        read: true,
        actionUrl: '/campaigns'
      },
      {
        id: '4',
        type: 'contribution',
        title: 'Contributions Processed',
        message: 'Your monthly contributions totaling $1,500 have been successfully processed.',
        date: '2024-01-15T09:15:00Z',
        read: true
      },
      {
        id: '5',
        type: 'security',
        title: 'KYC Verification Complete',
        message: 'Your identity verification has been approved. You earned 25 trust points!',
        date: '2024-01-12T11:20:00Z',
        read: true,
        actionUrl: '/kyc'
      },
      {
        id: '6',
        type: 'campaign',
        title: 'Campaign Joined Successfully',
        message: 'Welcome to Investment Growth Circle! Your security deposit of $500 has been locked.',
        date: '2024-01-10T14:25:00Z',
        read: true,
        actionUrl: '/campaigns'
      }
    ];

    setNotifications(mockNotifications);
  };

  // Convert real transactions to the format expected by the UI
  const transactions = realTransactions.map(t => ({
    id: t.id,
    type: t.type,
    amount: t.amount,
    status: t.status,
    description: t.description,
    date: t.date,
    campaignName: t.campaignName,
    reference: t.reference
  }));
  
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'top-up':
        return <Plus className="h-5 w-5 text-success-600" />;
      case 'contribution':
        return <ArrowUpRight className="h-5 w-5 text-primary-600" />;
      case 'payout':
        return <ArrowDownLeft className="h-5 w-5 text-success-600" />;
      case 'withdraw':
        return <ArrowUpRight className="h-5 w-5 text-warning-600" />;
      case 'deposit-locked':
        return <Shield className="h-5 w-5 text-warning-600" />;
      case 'deposit-released':
        return <Shield className="h-5 w-5 text-success-600" />;
      default:
        return <DollarSign className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'top-up':
      case 'payout':
      case 'deposit-released':
        return 'text-success-600';
      case 'contribution':
        return 'text-primary-600';
      case 'withdraw':
      case 'deposit-locked':
        return 'text-warning-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-warning-500" />;
      case 'failed':
        return <AlertTriangle className="h-4 w-4 text-error-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'payout':
        return <TrendingUp className="h-5 w-5 text-success-600" />;
      case 'contribution':
        return <Target className="h-5 w-5 text-primary-600" />;
      case 'campaign':
        return <Target className="h-5 w-5 text-purple-600" />;
      case 'security':
        return <Shield className="h-5 w-5 text-warning-600" />;
      default:
        return <HistoryIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    const typeMatch = filterType === 'all' || transaction.type === filterType;
    const statusMatch = filterStatus === 'all' || transaction.status === filterStatus;
    return typeMatch && statusMatch;
  });

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  if (transactionsLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="text-gray-500 mt-4">Loading transactions...</p>
        </div>
      </div>
    );
  }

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
              History & Notifications
            </h1>
            <p className="text-slate-300 mt-1 text-lg">Track your transactions and stay updated</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg">
              {notifications.filter(n => !n.read).length} unread
            </span>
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
              onClick={() => setActiveTab('transactions')}
              className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
                activeTab === 'transactions'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              Transaction History
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
                activeTab === 'notifications'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              Notifications ({notifications.filter(n => !n.read).length})
            </button>
          </nav>
        </motion.div>

        {/* Content */}
        {activeTab === 'transactions' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="card">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Filter className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Filters:</span>
                </div>
                
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Types</option>
                  <option value="top-up">Top-ups</option>
                  <option value="contribution">Contributions</option>
                  <option value="payout">Payouts</option>
                  <option value="withdraw">Withdrawals</option>
                  <option value="deposit-locked">Deposits Locked</option>
                  <option value="deposit-released">Deposits Released</option>
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>

            {/* Transactions List */}
            <div className="card">
              <div className="space-y-4">
                {filteredTransactions.length === 0 ? (
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl blur-lg opacity-30" />
                    <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 text-center border border-slate-700/50">
                      <p className="text-gray-500">Try adjusting your filters or make your first transaction.</p>
                    </div>
                  </div>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          {getTransactionIcon(transaction.type)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-medium text-gray-900">{transaction.description}</p>
                            {getStatusIcon(transaction.status)}
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <span className="text-xs text-slate-400">
                              {new Date(transaction.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                            {transaction.campaignName && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                                {transaction.campaignName}
                              </span>
                            )}
                            {transaction.reference && (
                              <span className="font-mono text-xs">{transaction.reference}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-semibold ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'contribution' || transaction.type === 'withdraw' || transaction.type === 'deposit-locked' ? '-' : '+'}
                          ${transaction.amount.toLocaleString()}
                        </p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          transaction.status === 'completed' ? 'bg-success-100 text-success-800' :
                          transaction.status === 'pending' ? 'bg-warning-100 text-warning-800' :
                          'bg-error-100 text-error-800'
                        }`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            {notifications.length === 0 ? (
              <div className="card text-center py-8">
                <HistoryIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Notifications</h3>
                <p className="text-gray-500">You're all caught up! New notifications will appear here.</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    !notification.read ? 'transform hover:scale-102' : ''
                  }`}
                  onClick={() => markNotificationAsRead(notification.id)}
                >
                  {!notification.read && (
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-lg opacity-30" />
                  )}
                  <div className={`relative p-6 rounded-2xl border transition-all ${
                    !notification.read 
                      ? 'bg-slate-800/80 backdrop-blur-xl border-cyan-500/30' 
                      : 'bg-slate-800/50 backdrop-blur-xl border-slate-700/50 hover:bg-slate-800/70'
                  }`}>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className={`font-medium ${!notification.read ? 'text-white' : 'text-slate-200'}`}>
                            {notification.title}
                          </h3>
                          <div className="flex items-center space-x-2">
                            {!notification.read && (
                              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                            )}
                            <span className="text-xs text-slate-400">
                              {new Date(notification.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                        </div>
                        <p className={`text-sm ${!notification.read ? 'text-slate-300' : 'text-slate-400'}`}>
                          {notification.message}
                        </p>
                        {notification.actionUrl && (
                          <button className="mt-2 text-sm font-medium text-cyan-400 hover:text-cyan-300">
                            View Details →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}