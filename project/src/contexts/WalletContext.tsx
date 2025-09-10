import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useTransactions } from './TransactionContext';

interface Transaction {
  id: string;
  type: 'top-up' | 'withdrawal' | 'contribution' | 'payout' | 'deposit-locked' | 'deposit-released';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  description: string;
  date: string;
  campaignName?: string;
  reference?: string;
}

interface WalletBalance {
  totalBalance: number;
  availableBalance: number;
  lockedBalance: number;
}

interface WalletContextType {
  balance: WalletBalance;
  transactions: Transaction[];
  loading: boolean;
  topUp: (amount: number) => Promise<void>;
  withdraw: (amount: number) => Promise<void>;
  lockFunds: (amount: number, campaignName: string) => Promise<void>;
  releaseFunds: (amount: number, campaignName: string) => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const transactionContext = useTransactions();
  const [balance, setBalance] = useState<WalletBalance>({
    totalBalance: 0,
    availableBalance: 0,
    lockedBalance: 0
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      initializeWallet();
    }
  }, [user]);

  const initializeWallet = async () => {
    try {
      // Mock initial wallet data
      const mockBalance = {
        totalBalance: 5420.50,
        availableBalance: 4220.50,
        lockedBalance: 1200.00
      };

      const mockTransactions: Transaction[] = [
        {
          id: '1',
          type: 'top-up',
          amount: 2000,
          status: 'completed',
          description: 'Wallet top-up via Stripe',
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          reference: 'TOP-2024-001'
        },
        {
          id: '2',
          type: 'deposit-locked',
          amount: 500,
          status: 'completed',
          description: 'Security deposit locked',
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          campaignName: 'Investment Growth Circle',
          reference: 'DEP-2024-001'
        },
        {
          id: '3',
          type: 'contribution',
          amount: 1000,
          status: 'completed',
          description: 'Monthly contribution',
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          campaignName: 'Investment Growth Circle',
          reference: 'CON-2024-001'
        },
        {
          id: '4',
          type: 'deposit-locked',
          amount: 250,
          status: 'completed',
          description: 'Security deposit locked',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          campaignName: 'Emergency Fund Circle',
          reference: 'DEP-2024-002'
        },
        {
          id: '5',
          type: 'contribution',
          amount: 500,
          status: 'completed',
          description: 'Monthly contribution',
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          campaignName: 'Emergency Fund Circle',
          reference: 'CON-2024-002'
        }
      ];

      setBalance(mockBalance);
      setTransactions(mockTransactions);
    } catch (error) {
      console.error('Failed to initialize wallet:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateTransactionId = () => {
    return `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  const topUp = async (amount: number) => {
    // Create transaction record
    await transactionContext.createTransaction({
      type: 'top-up',
      amount,
      status: 'completed',
      description: 'Wallet top-up via Stripe',
      metadata: {
        paymentMethod: 'stripe_card',
        stripePaymentIntentId: `pi_${Date.now()}`
      }
    });

    const newTransaction: Transaction = {
      id: generateTransactionId(),
      type: 'top-up',
      amount,
      status: 'completed',
      description: 'Wallet top-up via Stripe',
      date: new Date().toISOString(),
      reference: `TOP-${new Date().getFullYear()}-${String(transactions.length + 1).padStart(3, '0')}`
    };

    // Update balance
    setBalance(prev => ({
      ...prev,
      totalBalance: prev.totalBalance + amount,
      availableBalance: prev.availableBalance + amount
    }));

    // Add transaction
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const withdraw = async (amount: number) => {
    if (amount > balance.availableBalance) {
      throw new Error('Insufficient available balance');
    }

    // Create transaction record
    await transactionContext.createTransaction({
      type: 'withdrawal',
      amount,
      status: 'pending',
      description: 'Bank transfer withdrawal',
      metadata: {
        bankAccount: 'primary_bank'
      }
    });

    const newTransaction: Transaction = {
      id: generateTransactionId(),
      type: 'withdrawal',
      amount,
      status: 'pending',
      description: 'Bank transfer withdrawal',
      date: new Date().toISOString(),
      reference: `WTH-${new Date().getFullYear()}-${String(transactions.length + 1).padStart(3, '0')}`
    };

    // Update balance
    setBalance(prev => ({
      ...prev,
      totalBalance: prev.totalBalance - amount,
      availableBalance: prev.availableBalance - amount
    }));

    // Add transaction
    setTransactions(prev => [newTransaction, ...prev]);

    // Simulate processing time - update status after delay
    setTimeout(() => {
      setTransactions(prev => 
        prev.map(tx => 
          tx.id === newTransaction.id 
            ? { ...tx, status: 'completed' as const }
            : tx
        )
      );
    }, 3000);
  };

  const lockFunds = async (amount: number, campaignName: string) => {
    if (amount > balance.availableBalance) {
      throw new Error('Insufficient available balance');
    }

    // Create transaction record
    await transactionContext.createTransaction({
      type: 'deposit-locked',
      amount,
      status: 'completed',
      description: `Security deposit locked for ${campaignName}`,
      campaignName,
      campaignId: `camp_${campaignName.toLowerCase().replace(/\s+/g, '_')}`
    });

    const newTransaction: Transaction = {
      id: generateTransactionId(),
      type: 'deposit-locked',
      amount,
      status: 'completed',
      description: `Security deposit locked for ${campaignName}`,
      date: new Date().toISOString(),
      campaignName,
      reference: `DEP-${new Date().getFullYear()}-${String(transactions.length + 1).padStart(3, '0')}`
    };

    // Move funds from available to locked
    setBalance(prev => ({
      ...prev,
      availableBalance: prev.availableBalance - amount,
      lockedBalance: prev.lockedBalance + amount
    }));

    // Add transaction
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const releaseFunds = async (amount: number, campaignName: string) => {
    // Create transaction record
    await transactionContext.createTransaction({
      type: 'deposit-released',
      amount,
      status: 'completed',
      description: `Security deposit released from ${campaignName}`,
      campaignName,
      campaignId: `camp_${campaignName.toLowerCase().replace(/\s+/g, '_')}`
    });

    const newTransaction: Transaction = {
      id: generateTransactionId(),
      type: 'deposit-released',
      amount,
      status: 'completed',
      description: `Security deposit released from ${campaignName}`,
      date: new Date().toISOString(),
      campaignName,
      reference: `REL-${new Date().getFullYear()}-${String(transactions.length + 1).padStart(3, '0')}`
    };

    // Move funds from locked to available
    setBalance(prev => ({
      ...prev,
      availableBalance: prev.availableBalance + amount,
      lockedBalance: prev.lockedBalance - amount
    }));

    // Add transaction
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const refreshBalance = async () => {
    setLoading(true);
    await initializeWallet();
  };

  const value = {
    balance,
    transactions,
    loading,
    topUp,
    withdraw,
    lockFunds,
    releaseFunds,
    refreshBalance
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}