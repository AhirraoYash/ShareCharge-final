import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    document.cookie = "isAdmin=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold text-[#32CD32]">Admin Dashboard</h2>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link to="/admin/dashboard" className="flex items-center p-2 text-gray-700 hover:bg-green-50 rounded-lg">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/stations" className="flex items-center p-2 text-gray-700 hover:bg-green-50 rounded-lg">
                Manage Stations
              </Link>
            </li>
            <li>
              <Link to="/admin/bookings" className="flex items-center p-2 text-gray-700 hover:bg-green-50 rounded-lg">
                Bookings
              </Link>
            </li>
            <li>
              <Link to="/admin/allUser" className="flex items-center p-2 text-gray-700 hover:bg-green-50 rounded-lg">
                Users
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-3 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">Admin Panel</h1>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-red-600 hover:text-red-800"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout; 