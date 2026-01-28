import { useState } from "react";
import { useWallet } from "../context/WalletContext";
import {getBalance } from "../auth/wallet";
import { Wallet, Plus, Loader, AlertCircle, CheckCircle } from "lucide-react";

const AddMoney = ({ closeForm }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { updateWalletBalance } = useWallet();

  // Predefined amounts for quick selection
  const quickAmounts = [100, 500, 1000, 2000, 5000];

  const handleQuickAmountSelect = (value) => {
    setAmount(value.toString());
    setError("");
  };

  const validateAmount = (value) => {
    const numValue = Number(value);
    if (!value || value.trim() === "") {
      return "Please enter an amount";
    }
    if (isNaN(numValue) || numValue <= 0) {
      return "Please enter a valid amount";
    }
    if (numValue > 50000) {
      return "Maximum amount allowed is ₹50,000";
    }
    if (numValue < 100) {
      return "Minimum amount should be ₹100";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate amount
    const validationError = validateAmount(amount);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      // Generate a transaction ID
      const transactionId = 'TXN_' + Date.now();
      
      // First ensure wallet exists
      try {
        await createWallet();
      } catch (err) {
        // Ignore if wallet already exists
        if (!err.message.includes('already exists')) {
          throw err;
        }
      }

      // Add money to wallet
      const response = await addMoneyToWallet({
        amount: Number(amount),
        transactionId,
        paymentMethod: 'card'
      });

      if (response.success) {
        setSuccess(true);
        updateWalletBalance(response.balance);
        
        // Show success message for 2 seconds before closing
        setTimeout(() => {
          closeForm();
        }, 2000);
      } else {
        setError(response.message || 'Failed to add money');
      }
    } catch (err) {
      setError(err.message || 'Failed to process transaction');
    } finally {
      setLoading(false);
    }
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    setError("");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Wallet className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Add Money to Wallet</h2>
          </div>
          <button
            onClick={closeForm}
            className="text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>

        {/* Quick Amount Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quick Select Amount
          </label>
          <div className="grid grid-cols-3 gap-2">
            {quickAmounts.map((value) => (
              <button
                key={value}
                onClick={() => handleQuickAmountSelect(value)}
                className={`py-2 px-4 rounded-lg border ${
                  amount === value.toString()
                    ? 'border-blue-500 bg-blue-50 text-blue-600'
                    : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'
                }`}
              >
                ₹{value}
              </button>
            ))}
          </div>
        </div>

        {/* Add Money Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter Amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                ₹
              </span>
              <input
                type="number"
                value={amount}
                onChange={handleAmountChange}
                placeholder="Enter amount"
                className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  error ? 'border-red-500' : 'border-gray-200'
                }`}
                disabled={loading}
              />
            </div>
            {error && (
              <div className="mt-2 flex items-center text-red-500 text-sm">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </div>
            )}
          </div>

          {/* Success Message */}
          {success && (
            <div className="flex items-center text-green-500 text-sm mt-2">
              <CheckCircle size={16} className="mr-1" />
              Money added successfully!
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || success}
            className={`w-full py-3 rounded-lg flex items-center justify-center space-x-2 ${
              loading || success
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {loading ? (
              <>
                <Loader className="animate-spin" size={20} />
                <span>Processing...</span>
              </>
            ) : success ? (
              <>
                <CheckCircle size={20} />
                <span>Added Successfully</span>
              </>
            ) : (
              <>
                <Plus size={20} />
                <span>Add Money</span>
              </>
            )}
          </button>
        </form>

        {/* Information Text */}
        <p className="mt-4 text-sm text-gray-500 text-center">
          Amount will be added to your wallet instantly
        </p>
      </div>
    </div>
  );
};

export default AddMoney;
