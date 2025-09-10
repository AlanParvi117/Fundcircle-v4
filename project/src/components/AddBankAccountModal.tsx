import React, { useState } from 'react';
import { X, Ban as Bank, Shield } from 'lucide-react';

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

interface AddBankAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (bankAccount: BankAccount) => void;
}

export default function AddBankAccountModal({ isOpen, onClose, onSuccess }: AddBankAccountModalProps) {
  const [loading, setLoading] = useState(false);
  const [accountType, setAccountType] = useState<'us' | 'international'>('us');
  const [formData, setFormData] = useState({
    accountHolderName: '',
    bankName: '',
    routingNumber: '',
    accountNumber: '',
    accountTypeSelect: 'checking',
    iban: '',
    bic: '',
    country: 'United States'
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate bank account creation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newBankAccount: BankAccount = {
        id: `ba_${Date.now()}`,
        type: accountType,
        accountHolderName: formData.accountHolderName,
        bankName: formData.bankName,
        country: formData.country,
        currency: 'USD',
        status: 'pending_verification',
        created: new Date().toISOString(),
        ...(accountType === 'us' ? {
          routingNumber: formData.routingNumber,
          accountNumber: formData.accountNumber,
          accountType: formData.accountTypeSelect
        } : {
          iban: formData.iban,
          bic: formData.bic
        })
      };

      onSuccess(newBankAccount);
      setFormData({
        accountHolderName: '',
        bankName: '',
        routingNumber: '',
        accountNumber: '',
        accountTypeSelect: 'checking',
        iban: '',
        bic: '',
        country: 'United States'
      });
    } catch (error) {
      console.error('Failed to add bank account:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Add Bank Account</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value as 'us' | 'international')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="us">US Bank Account</option>
                <option value="international">International Bank Account</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Holder Name</label>
              <input
                type="text"
                required
                value={formData.accountHolderName}
                onChange={(e) => setFormData(prev => ({ ...prev, accountHolderName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
              <input
                type="text"
                required
                value={formData.bankName}
                onChange={(e) => setFormData(prev => ({ ...prev, bankName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Chase Bank"
              />
            </div>

            {accountType === 'us' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Routing Number</label>
                  <input
                    type="text"
                    required
                    value={formData.routingNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, routingNumber: e.target.value.replace(/\D/g, '') }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="021000021"
                    maxLength={9}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                  <input
                    type="text"
                    required
                    value={formData.accountNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, accountNumber: e.target.value.replace(/\D/g, '') }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="1234567890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                  <select
                    value={formData.accountTypeSelect}
                    onChange={(e) => setFormData(prev => ({ ...prev, accountTypeSelect: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="checking">Checking</option>
                    <option value="savings">Savings</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IBAN</label>
                  <input
                    type="text"
                    required
                    value={formData.iban}
                    onChange={(e) => setFormData(prev => ({ ...prev, iban: e.target.value.toUpperCase() }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="GB29 NWBK 6016 1331 9268 19"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">BIC/SWIFT Code</label>
                  <input
                    type="text"
                    required
                    value={formData.bic}
                    onChange={(e) => setFormData(prev => ({ ...prev, bic: e.target.value.toUpperCase() }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="NWBKGB2L"
                  />
                </div>
              </>
            )}

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <Shield className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800 mb-1">Secure & Encrypted</h4>
                  <p className="text-sm text-blue-700">Your banking details are encrypted and secure.</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Adding...
                  </div>
                ) : (
                  'Add Bank Account'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}