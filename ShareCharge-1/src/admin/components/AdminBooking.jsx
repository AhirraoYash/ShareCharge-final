import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AdminBooking = () => {
  const [bookings] = useState([
    {
      id: 1,
      userName: "Yash Ahirrao",
      vehicleName: "Tesla Model 3",
      stationName: "Central EV Station", 
      price: "25.00",
      chargerType: "DC Fast Charging",
      status: "Completed"
    }
  ]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Booking History</h1>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Station</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Charger Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bookings.map((booking) => (
                <motion.tr 
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.vehicleName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.stationName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.chargerType}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      booking.status === "Completed" 
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBooking;
