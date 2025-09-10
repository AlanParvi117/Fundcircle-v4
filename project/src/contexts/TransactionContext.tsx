import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useNotification } from './NotificationContext';

export interface Transaction {
  id: string;
  userId: string;
  type: 'top-up' | 'withdrawal' | 'contribution' | 'payout' | 'deposit-locked' | 'deposit-released';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  description: string;
  date: string;
  campaignId?: string;
  campaignName?: string;
  reference: string;
  metadata?: {
    paymentMethod?: string;
    bankAccount?: string;
    stripePaymentIntentId?: string;
    contributionDueDate?: string;
    payoutPosition?: number;
  };
}

interface TransactionContextType {
  transactions: Transaction[];
  loading: boolean;
  createTransaction: (transaction: Omit<Transaction, 'id' | 'userId' | 'date' | 'reference'>) => Promise<Transaction>;
  getTransactionsByType: (type: Transaction['type']) => Transaction[];
  getTransactionsByCampaign: (campaignId: string) => Transaction[];
  refreshTransactions: () => Promise<void>;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadTransactions();
    }
  }, [user]);

  const loadTransactions = async () => {
    try {
      // Mock transactions data
      const mockTransactions: Transaction[] = [
        {
          id: '1',
          userId: user?.id || '1',
          type: 'top-up',
          amount: 2000,
          status: 'completed',
          description: 'Wallet top-up via Stripe',
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          reference: 'TOP-2024-001'
        },
        {
          id: '2',
          userId: user?.id || '1',
          type: 'deposit-locked',
          amount: 500,
          status: 'completed',
          description: 'Security deposit locked',
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          campaignName: 'Investment Growth Circle',
          reference: 'DEP-2024-001'
        }
      ];

      setTransactions(mockTransactions);
    } catch (error) {
      console.error('Failed to load transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const createTransaction = async (transactionData: Omit<Transaction, 'id' | 'userId' | 'date' | 'reference'>): Promise<Transaction> => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: `txn_${Date.now()}`,
      userId: user?.id || '1',
      date: new Date().toISOString(),
      reference: `REF-${Date.now()}`
    };

    setTransactions(prev => [newTransaction, ...prev]);
    return newTransaction;
  };

  const getTransactionsByType = (type: Transaction['type']) => {
    return transactions.filter(t => t.type === type);
  };

  const getTransactionsByCampaign = (campaignId: string) => {
    return transactions.filter(t => t.campaignId === campaignId);
  };

  const refreshTransactions = async () => {
    setLoading(true);
    await loadTransactions();
  };

  const value = {
    transactions,
    loading,
    createTransaction,
    getTransactionsByType,
    getTransactionsByCampaign,
    refreshTransactions
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}