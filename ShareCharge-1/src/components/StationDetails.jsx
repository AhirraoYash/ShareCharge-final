import React from 'react';
import { useNavigate } from 'react-router-dom';

const StationDetails = ({ station, onClose }) => {
  const navigate = useNavigate();

  if (!station) {
    return null;
  }

  const handleBooking = () => {
    // TODO: Implement booking logic
    console.log('Booking station:', station._id);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[9999]">
      <div className="bg-white rounded-lg w-full max-w-2xl mx-4 overflow-hidden shadow-xl">
        {/* Header */}
        <div className="bg-green-500 p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Station Details</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Station Info */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {station?.stationName || station?.name}
            </h3>
            <p className="text-gray-600 mb-4">{station.location}</p>
            <div className="flex items-center gap-4 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                station.status === 'Available' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {station.status}
              </span>
              <span className="text-gray-600">
                <span className="font-medium">Price:</span> ₹{station.pricePerUnit}/kWh
              </span>
            </div>
          </div>

          {/* Charger Details */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Charger Information</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Chargers</p>
                <p className="text-xl font-bold text-gray-800">{station.totalChargers}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Available Slots</p>
                <p className="text-xl font-bold text-gray-800">{station.availableSlots || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Additional Information</h4>
            <div className="bg-gray-50 p-4 rounded-lg">
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-gray-600">Operating Hours:</span>
                  <span className="font-medium">24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-600">Connector Types:</span>
                  <span className="font-medium">Type 2, CCS</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-600">Power Output:</span>
                  <span className="font-medium">Up to 50kW</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleBooking}
              className="flex-1 bg-green-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              Book Now
            </button>
            <button
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${station.latitude},${station.longitude}`)}
              className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationDetails; 