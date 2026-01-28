import React from 'react';
import { X, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import "animate.css";

const HelpSupport = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Background Blur with 60% opacity */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Help Support Popup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white bg-opacity-60 backdrop-blur-lg rounded-xl shadow-2xl z-[101] w-full max-w-md p-6 animate_animated animate_fadeInUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Help & Support</h2>
          <p className="text-gray-600 mt-2">We're here to help you 24/7</p>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          {/* Phone Support */}
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <div className="bg-[#32CD32] p-2 rounded-full mr-4">
              <Phone size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Phone Support</h3>
              <p className="text-gray-600">+91 8965896593</p>
            </div>
          </div>

          {/* Email Support */}
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <div className="bg-[#32CD32] p-2 rounded-full mr-4">
              <Mail size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Email Support</h3>
              <p className="text-gray-600">support@sharecharge.com</p>
            </div>
          </div>

          {/* Support Hours */}
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <div className="bg-[#32CD32] p-2 rounded-full mr-4">
              <Clock size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Support Hours</h3>
              <p className="text-gray-600">24/7 Available</p>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            For urgent assistance, please call our support number.
            <br />
            We aim to respond to emails within 24 hours.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default HelpSupport;