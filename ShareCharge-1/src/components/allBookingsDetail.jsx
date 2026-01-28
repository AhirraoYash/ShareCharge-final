import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import 'animate.css';

const allBookingsDetail = ({ closeBookings }) => {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const noBookingsImg = "/images/nobookings.png"; // Make sure this path is valid

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Transparent and blurred overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={closeBookings}
      ></div>

      {/* Main Booking Popup */}
      <div className={`relative bg-white bg-opacity-60 backdrop-blur-lg rounded-xl shadow-2xl z-50 w-full max-w-lg p-6 ${isVisible ? 'animate__animated animate__fadeInUp' : ''}`}>
        {/* Close Button */}
        <button
          onClick={closeBookings}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <h2 className={`text-3xl font-bold text-center text-gray-800 mb-6 tracking-wide ${isVisible ? 'animate__animated animate__fadeIn animate__delay-1s' : ''}`}>
          My Bookings
        </h2>
        {/* Sample Bookings Table */}
        <div className="overflow-x-auto mb-6">
          <table className="min-w-full bg-white bg-opacity-50 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 bg-opacity-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Vehicle</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Station</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Time</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-200">
                <td className="px-4 py-2 text-sm text-gray-800">Tesla Model 3</td>
                <td className="px-4 py-2 text-sm text-gray-800">Central Station</td>
                <td className="px-4 py-2 text-sm text-gray-800">10:00 AM</td>
                <td className="px-4 py-2">
                  <button 
                    className="px-3 py-1 text-sm text-white bg-red-500 hover:bg-red-600 rounded-full transition-colors"
                    onClick={() => {
                      // Add cancel booking logic here
                      console.log("Booking cancelled");
                    }}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
               
            </tbody>
          </table>
        </div>
        {/* Tab Switcher */}
        <div className={`flex justify-center gap-4 mb-6 ${isVisible ? 'animate__animated animate__fadeIn animate__delay-1s' : ''}`}>
          {["upcoming", "cancelled"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 text-lg font-medium rounded-full shadow-inner transition-all duration-300 ease-in-out focus:outline-none ${
                activeTab === tab
                  ? "bg-[#00b894] text-white scale-105 shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Bookings
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center px-6"
          >
            <motion.img
              src={noBookingsImg}
              alt="No Bookings"
              className={`w-44 h-auto mx-auto mb-4 ${isVisible ? 'animate__animated animate__bounce animate__infinite' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            />
            <p className={`text-gray-600 text-lg ${isVisible ? 'animate__animated animate__fadeIn animate__delay-2s' : ''}`}>
              {activeTab === "upcoming"
                ? "No upcoming bookings found."
                : "No cancelled bookings found."}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default allBookingsDetail;