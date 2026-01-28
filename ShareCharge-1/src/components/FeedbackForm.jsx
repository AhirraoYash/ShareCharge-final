import React, { useState } from 'react';
import { X, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const FeedbackForm = ({ onClose }) => {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get existing feedbacks from localStorage
    const existingFeedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    
    // Create new feedback object
    const newFeedback = {
      name: name || 'Anonymous User',
      rating,
      feedback,
      date: new Date().toISOString()
    };

    // Add new feedback to the list
    const updatedFeedbacks = [...existingFeedbacks, newFeedback];
    
    // Save to localStorage
    localStorage.setItem('feedbacks', JSON.stringify(updatedFeedbacks));
    
    // Close the form
    onClose();
    
    // Reload the page to show the new feedback
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Background Blur with 60% opacity */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Feedback Form Popup */}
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
          <h2 className="text-2xl font-semibold text-gray-900">Share Your Feedback</h2>
          <p className="text-gray-700 mt-2">Help us improve our service</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-1">
              Your Name (Optional)
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#32CD32] focus:border-transparent text-gray-900"
              placeholder="Enter your name"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">
              Rating
            </label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star
                    size={24}
                    className={`${
                      star <= rating
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Feedback Text */}
          <div>
            <label htmlFor="feedback" className="block text-sm font-medium text-gray-900 mb-1">
              Your Feedback
            </label>
            <textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#32CD32] focus:border-transparent text-gray-900"
              rows="4"
              placeholder="Share your experience with us..."
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-[#32CD32] text-white rounded-lg hover:bg-[#2db82d] transition-colors"
          >
            Submit Feedback
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default FeedbackForm;