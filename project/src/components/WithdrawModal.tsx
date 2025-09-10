import { useState } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { ArrowDownLeft, Ban as Bank, Shield, X, AlertTriangle } from 'lucide-react';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableBalance: number;
  onSuccess: (amount: number) => void;
}

export default function WithdrawModal({ isOpen, onClose, availableBalance, onSuccess }: WithdrawModalProps) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { addNotification } = useNotification();

  if (!isOpen) return null;

  const handleWithdraw = async () => {
    const withdrawAmount = parseFloat(amount);
    
    if (!withdrawAmount || withdrawAmount <= 0) {
      addNotification({
        type: 'error',
        message: 'Please enter a valid withdrawal amount'
      });
      return;
    }

    if (withdrawAmount > availableBalance) {
      addNotification({
        type: 'error',
        message: 'Insufficient available balance'
      });
      return;
    }

    if (withdrawAmount < 10) {
      addNotification({
        type: 'error',
        message: 'Minimum withdrawal amount is $10'
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate bank transfer processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would:
      // 1. Initiate bank transfer via your payment processor
      // 2. Update user balance in database
      // 3. Create transaction record
      // 4. Send confirmation email
      
      onSuccess(withdrawAmount);
      onClose();
      
      // Notification is handled by the parent component through onSuccess
    } catch (error) {
      // Error notification is handled by the parent component
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [50, 100, 250, 500].filter(amt => amt <= availableBalance);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Withdraw Funds</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Available Balance */}
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-green-800">Available Balance</span>
              <span className="text-lg font-bold text-green-600">${availableBalance.toFixed(2)}</span>
            </div>
          </div>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Withdrawal Amount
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
                max={availableBalance}
                step="0.01"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Minimum: $10 • Maximum: ${availableBalance.toFixed(2)}
            </p>
          </div>

          {/* Quick Amount Buttons */}
          {quickAmounts.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Quick amounts:</p>
              <div className="grid grid-cols-2 gap-2">
                {quickAmounts.map((quickAmount) => (
                  <button
                    key={quickAmount}
                    onClick={() => setAmount(quickAmount.toString())}
                    className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    ${quickAmount}
                  </button>
                ))}
                <button
                  onClick={() => setAmount(availableBalance.toString())}
                  className="px-3 py-2 text-sm font-medium text-primary-700 bg-primary-100 hover:bg-primary-200 rounded-lg transition-colors col-span-2"
                >
                  Withdraw All (${availableBalance.toFixed(2)})
                </button>
              </div>
            </div>
          )}

          {/* Bank Account Info */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Withdraw to:</p>
            <div className="flex items-center p-3 border border-gray-200 rounded-lg">
              <Bank className="h-5 w-5 text-gray-400 mr-3" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Primary Bank Account</p>
                <p className="text-xs text-gray-500">****1234 • Chase Bank</p>
              </div>
              <Shield className="h-4 w-4 text-green-500" />
            </div>
          </div>

          {/* Processing Time Notice */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
              <div>
                <h4 className="text-sm font-medium text-blue-800 mb-1">Processing Time</h4>
                <p className="text-sm text-blue-700">
                  Bank transfers typically take 1-3 business days to complete. You'll receive an email confirmation once processed.
                </p>
              </div>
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
              onClick={handleWithdraw}
              disabled={!amount || loading || parseFloat(amount) < 10 || parseFloat(amount) > availableBalance}
              className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <ArrowDownLeft className="h-4 w-4 mr-2" />
                  Withdraw ${amount || '0.00'}
                </div>
              )}
            </button>
          </div>

          {/* Demo Notice */}
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-800">
              <strong>Demo Mode:</strong> This is a simulated withdrawal. No real bank transfer will be initiated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}