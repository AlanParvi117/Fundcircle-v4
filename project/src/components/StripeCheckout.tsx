import { useState } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { CreditCard, Lock, Shield, X } from 'lucide-react';

interface StripeCheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}

export default function StripeCheckout({ isOpen, onClose, onSuccess }: StripeCheckoutProps) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { addNotification } = useNotification();

  if (!isOpen) return null;

  const handleTopUp = async () => {
    const topUpAmount = parseFloat(amount);
    
    if (!topUpAmount || topUpAmount < 10) {
      addNotification({
        type: 'error',
        message: 'Minimum top-up amount is $10'
      });
      return;
    }

    if (topUpAmount > 10000) {
      addNotification({
        type: 'error',
        message: 'Maximum top-up amount is $10,000'
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate Stripe payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would:
      // 1. Create payment intent on your backend
      // 2. Confirm payment with Stripe
      // 3. Update user balance in database
      
      onSuccess(topUpAmount);
      onClose();
      
      // Notification is handled by the parent component through onSuccess
    } catch (error) {
      // Error notification is handled by the parent component
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [50, 100, 250, 500, 1000];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Top Up Wallet</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Security Notice */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <Shield className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
              <div>
                <h4 className="text-sm font-medium text-blue-800 mb-1">Secure Payment</h4>
                <p className="text-sm text-blue-700">
                  Your payment is processed securely through Stripe. We never store your card details.
                </p>
              </div>
            </div>
          </div>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Top-up Amount
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-lg">$</span>
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input-field pl-8 text-lg font-medium"
                placeholder="0.00"
                min="10"
                max="10000"
                step="0.01"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Minimum: $10 • Maximum: $10,000</p>
          </div>

          {/* Quick Amount Buttons */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Quick amounts:</p>
            <div className="grid grid-cols-3 gap-2">
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  onClick={() => setAmount(quickAmount.toString())}
                  className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  ${quickAmount}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Payment method:</p>
            <div className="flex items-center p-3 border border-gray-200 rounded-lg">
              <CreditCard className="h-5 w-5 text-gray-400 mr-3" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Credit/Debit Card</p>
                <p className="text-xs text-gray-500">Visa, Mastercard, American Express</p>
              </div>
              <Lock className="h-4 w-4 text-green-500" />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleTopUp}
              disabled={!amount || loading || parseFloat(amount) < 10}
              className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : (
                `Pay $${amount || '0.00'}`
              )}
            </button>
          </div>

          {/* Demo Notice */}
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-800">
              <strong>Demo Mode:</strong> This is a simulated payment. No real charges will be made.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}