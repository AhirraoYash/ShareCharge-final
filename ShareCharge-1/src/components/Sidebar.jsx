// // components/Sidebar.jsx
// import { useEffect, useState } from "react";
// import { X, UserCircle, History, Car, HelpCircle, CalendarCheck, Receipt, LogOut, ShieldCheck } from "lucide-react";
// import { Link } from "react-router-dom";
// import VehiclePopup from "./VehiclePopup"; 
// import AllBookingsDetail from "./allBookingsDetail";
// import { fetchUserDetails } from "../auth/user";//user auth

// const Sidebar = ({ isOpen, onClose, openAccount }) => {
//   const [isVehiclePopupOpen, setIsVehiclePopupOpen] = useState(false);
//   const [isBookingsPopupOpen, setIsBookingsPopupOpen] = useState(false);
//   const [userDetails, setUserDetails] = useState(
//     {
//       name: "",
//       profileImage: "",
//       email: "",
//     }
//   );

//   useEffect(() => {
//     const fetchUserDetailsData = async () => {
     
//         const response = await fetchUserDetails();
//         // console.log(response.user,"response.user in sidebar");
//         setUserDetails(response.user);
//     };
//     fetchUserDetailsData();
//   }, []);

//   const user = {
//     name: userDetails.firstName + " " + userDetails.lastName,
//     profileImage:""
//   };

//   // Function to open the vehicle popup
//   const openVehiclePopup = () => {
//     setIsVehiclePopupOpen(true);
//   };

//   // Function to close the vehicle popup
//   const closeVehiclePopup = () => {
//     setIsVehiclePopupOpen(false);
//   };

//   // Function to open bookings popup
//   const openBookingsPopup = () => {
//     setIsBookingsPopupOpen(true);
//   };

//   // Function to close bookings popup
//   const closeBookingsPopup = () => {
//     setIsBookingsPopupOpen(false);
//   };

//   return (
//     <>
//       <div className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg z-50 transform transition-transform duration-500 ease-in-out ${
//         isOpen ? "translate-x-0" : "translate-x-full"
//       }`}>
//         <div className="flex justify-between items-center p-4 border-b border-gray-200">
//           <h2 className="text-lg font-semibold">User Profile</h2>
//           <button onClick={onClose}><X size={20} className="text-gray-600" /></button>
//         </div>

//         <div className="p-6 text-center">
//           <img src={user.profileImage} alt="Profile" className="w-24 h-24 rounded-full mx-auto mb-2 shadow-md border-2 border-[#32CD32]" />
//           <h3 className="text-base font-medium text-gray-700 mt-2">{user.name}</h3>
//         </div>

//         <div className="px-6 space-y-4">
//           <button onClick={openAccount} className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full">
//             <UserCircle size={18} /><span>My Account</span>
//           </button>

//           <SidebarItem to="/history" icon={<History size={18} />} label="Charging History" />

//           <button
//             onClick={openVehiclePopup}
//             className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
//           >
//             <Car size={18} />
//             <span>My Vehicle</span>
//           </button>

//           <SidebarItem to="/support" icon={<HelpCircle size={18} />} label="Help & Support" />
          
//           <button
//             onClick={openBookingsPopup}
//             className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
//           >
//             <CalendarCheck size={18} />
//             <span>My Bookings</span>
//           </button>

//           <SidebarItem to="/transactions" icon={<Receipt size={18} />} label="My Transactions" />
//           <hr className="border-t border-gray-300" />
//           <SidebarItem to="/logout" icon={<LogOut size={18} />} label="Logout" /> 
//         </div>
//       </div>

//       {isOpen && <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40" onClick={onClose}></div>}

//       {isVehiclePopupOpen && (
//         <VehiclePopup onClose={closeVehiclePopup} closeSidebar={onClose} />
//       )}

//       {isBookingsPopupOpen && (
//         <AllBookingsDetail closeBookings={closeBookingsPopup} />
//       )}
//     </>
//   );
// };

// const SidebarItem = ({ to, icon, label }) => (
//   <Link to={to} className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition">
//     {icon}
//     <span>{label}</span>
//   </Link>
// );

// export default Sidebar;



// components/Sidebar.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  X,
  UserCircle,
  History,
  Car,
  HelpCircle,
  CalendarCheck,
  Receipt,
  LogOut,
  Crown,
  Sparkles,
} from "lucide-react";
import VehiclePopup from "./VehiclePopup";
import AllBookingsDetail from "./allBookingsDetail";
import PremiumPopup from "./PremiumPopup";
import { fetchUserDetails, logout } from "../auth/user";
import { motion } from "framer-motion";
import MyTransactions from "./MyTransactions";
import ChargingHistoryPopup from "./ChargingHistoryPopup";
import HelpSupport from "./HelpSupport";

const Sidebar = ({ isOpen, onClose, openAccount }) => {
  const navigate = useNavigate();
  const [isVehiclePopupOpen, setIsVehiclePopupOpen] = useState(false);
  const [isBookingsPopupOpen, setIsBookingsPopupOpen] = useState(false);
  const [isPremiumPopupOpen, setIsPremiumPopupOpen] = useState(false);
  const [isTransactionsOpen, setIsTransactionsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isHelpSupportOpen, setIsHelpSupportOpen] = useState(false);
  const [userDetails, setUserDetails] = useState({
    firstName: "",
    lastName: "",
    profileImage: "",
    email: "",
    subscription: false,
    subscriptionEndDate: null
  });
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const fetchUserDetailsData = async () => {
      try {
        const response = await fetchUserDetails();
        if (response.success) {
          setUserDetails(response.user);
          setIsSubscribed(response.user.subscription || false);
          
          // Check if subscription has expired
          if (response.user.subscriptionEndDate) {
            const endDate = new Date(response.user.subscriptionEndDate);
            if (endDate < new Date()) {
              setIsSubscribed(false);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };
    fetchUserDetailsData();
  }, []);

  const user = {
    name: userDetails.firstName + " " + userDetails.lastName,
    profileImage: userDetails.profileImage || "/images/default-user.png",
  };

  const openVehiclePopup = () => setIsVehiclePopupOpen(true);
  const closeVehiclePopup = () => setIsVehiclePopupOpen(false);

  const openBookingsPopup = () => setIsBookingsPopupOpen(true);
  const closeBookingsPopup = () => setIsBookingsPopupOpen(false);

  const openPremiumPopup = () => setIsPremiumPopupOpen(true);
  const closePremiumPopup = () => setIsPremiumPopupOpen(false);

  const openTransactions = () => setIsTransactionsOpen(true);
  const closeTransactions = () => setIsTransactionsOpen(false);

  const openHistory = () => setIsHistoryOpen(true);
  const closeHistory = () => setIsHistoryOpen(false);

  const openHelpSupport = () => setIsHelpSupportOpen(true);
  const closeHelpSupport = () => setIsHelpSupportOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
      onClose();
      navigate('/login');
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
      // Still logout even if API fails
      onClose();
      navigate('/login');
      window.location.reload();
    }
  };

  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg z-50 transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">User Profile</h2>
          <button onClick={onClose}>
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 text-center relative group">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="relative"
          >
            <img
              src={user.profileImage}
              alt="Profile"
              className={`w-24 h-24 rounded-full mx-auto mb-2 shadow-md border-2 ${
                isSubscribed ? "border-yellow-500" : "border-[#32CD32]"
              }`}
            />
            {isSubscribed && (
              <motion.div
                className="absolute -top-2 -right-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-yellow-500 rounded-full blur-sm opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <Crown
                    size={16}
                    className="relative text-yellow-500 group-hover:text-yellow-400 transition-colors"
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
          <h3 className="text-base font-medium text-gray-700 mt-2">
            {user.name}
          </h3>
          {isSubscribed && (
            <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full mt-1">
              Premium Member {userDetails.subscriptionEndDate && `(Until ${new Date(userDetails.subscriptionEndDate).toLocaleDateString()})`}
            </span>
          )}
        </div>

        <div className="px-6 space-y-4">
          <button
            onClick={openAccount}
            className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
          >
            <UserCircle size={18} />
            <span>My Account</span>
          </button>

          {!isSubscribed && (
            <button
              onClick={openPremiumPopup}
              className="flex items-center justify-center space-x-2 w-full px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all transform hover:scale-[1.02] shadow-md"
            >
              <Sparkles size={18} />
              <span className="font-medium">Get Premium</span>
            </button>
          )}

          <button
            onClick={openHistory}
            className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
          >
            <History size={18} />
            <span>Charging History</span>
          </button>

          <button
            onClick={openVehiclePopup}
            className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
          >
            <Car size={18} />
            <span>My Vehicle</span>
          </button>

          <button
            onClick={openHelpSupport}
            className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
          >
            <HelpCircle size={18} />
            <span>Help & Support</span>
          </button>

          {isSubscribed && (
            <button
              onClick={openBookingsPopup}
              className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
            >
              <CalendarCheck size={18} />
              <span>My Bookings</span>
            </button>
          )}

          <button
            onClick={openTransactions}
            className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition w-full"
          >
            <Receipt size={18} />
            <span>My Transactions</span>
          </button>

          <hr className="border-t border-gray-300" />

          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 text-gray-700 hover:text-red-500 transition w-full"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40" onClick={onClose}></div>
      )}

      {isVehiclePopupOpen && <VehiclePopup onClose={closeVehiclePopup} closeSidebar={onClose} />}
      {isBookingsPopupOpen && <AllBookingsDetail closeBookings={closeBookingsPopup} />}
      {isPremiumPopupOpen && <PremiumPopup onClose={closePremiumPopup} />}
      {isTransactionsOpen && <MyTransactions closeTransactions={closeTransactions} />}
      {isHistoryOpen && <ChargingHistoryPopup />}
      {isHelpSupportOpen && <HelpSupport onClose={closeHelpSupport} />}
    </>
  );
};

const SidebarItem = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center space-x-3 text-gray-700 hover:text-[#32CD32] transition">
    {icon}
    <span>{label}</span>
  </Link>
);

export default Sidebar;
