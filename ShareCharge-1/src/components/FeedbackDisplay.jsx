import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const FeedbackDisplay = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    // Load feedbacks from localStorage on component mount
    const savedFeedbacks = localStorage.getItem('feedbacks');
    if (savedFeedbacks) {
      setFeedbacks(JSON.parse(savedFeedbacks));
    }
  }, []);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {feedbacks && feedbacks.length > 0 ? (
        feedbacks.map((feedback, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white border rounded-xl p-6 text-left shadow-md hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-xl font-semibold text-gray-600">
                  {feedback?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <h4 className="font-semibold">{feedback?.name || 'Anonymous User'}</h4>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${
                        i < (feedback?.rating || 5)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700 italic mb-2">"{feedback?.feedback || 'No feedback provided'}"</p>
            <p className="text-sm text-gray-500 text-right">
              {feedback?.date ? new Date(feedback.date).toLocaleDateString() : 'No date'}
            </p>
          </motion.div>
        ))
      ) : (
        <div className="col-span-3 text-center py-8">
          <p className="text-gray-500">No feedbacks available yet. Be the first to share your experience!</p>
        </div>
      )}
    </div>
  );
};

export default FeedbackDisplay;