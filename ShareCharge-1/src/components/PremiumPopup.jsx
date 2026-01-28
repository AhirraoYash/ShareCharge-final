// components/PremiumSubscriptionPopup.jsx
import { useState } from "react";
import { X, Crown } from "lucide-react";
import { motion } from "framer-motion";
import PaymentForm from "./PremiumPaymentForm";
import { updateSubscription } from "../auth/user";

const PremiumPopup = ({ onClose, onSuccess }) => {
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleProceedToPay = () => {
    setShowPaymentForm(true);
  };

  const handlePaymentSuccess = async () => {
    try {
      setLoading(true);
      setError(null);

      // Update user's subscription status using the function from user.js
      const response = await updateSubscription();

      if (response.success) {
        setShowPaymentForm(false);
        setShowCongrats(true);
        onSuccess?.();

        setTimeout(() => {
          setShowCongrats(false);
          onClose();
          // Refresh the page after closing the popup
          window.location.reload();
        }, 3000);
      } else {
        setError("Failed to update subscription status");
      }
    } catch (error) {
      setError(error.response?.data?.message || "An error occurred while updating subscription");
      console.error("Subscription update error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>

        {!showPaymentForm && !showCongrats && (
          <div className="text-center">
            <div className="mb-6">
              <Crown size={48} className="mx-auto text-yellow-500" />
              <h2 className="text-2xl font-bold mt-4 mb-2 text-black">Upgrade to Premium</h2>
              <p className="text-gray-600">
                Get exclusive benefits and enhanced features with our premium subscription
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <span className="text-green-500">✓</span>
                <span className="text-black">Priority access to charging stations</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-green-500">✓</span>
                <span className="text-black">Discounted charging rates</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-green-500">✓</span>
                <span className="text-black">24/7 premium support</span>
              </div>
            </div>

            <button
              onClick={handleProceedToPay}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-2 rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all transform hover:scale-[1.02]"
              disabled={loading}
            >
              {loading ? "Processing..." : "Upgrade Now - ₹499/month"}
            </button>

            {error && (
              <p className="text-red-500 mt-4 text-sm">{error}</p>
            )}
          </div>
        )}

        {showPaymentForm && (
          <PaymentForm onSuccess={handlePaymentSuccess} onCancel={() => setShowPaymentForm(false)} />
        )}

        {showCongrats && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <Crown size={64} className="mx-auto text-yellow-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-black">Congratulations!</h2>
            <p className="text-gray-600">
              You are now a premium member. Enjoy your enhanced features!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PremiumPopup;