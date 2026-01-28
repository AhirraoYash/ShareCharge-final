import { X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { fetchUserDetails, updateUserDetails } from "../auth/user";
import { useNavigate } from "react-router-dom";

const MyAccountPopup = ({ onClose }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);
  
  const [userInfo, setUserInfo] = useState({
    profileImage: "",
    fullName: "",
    email: "",
    mobile: "",
    pincode: "",
  });
  
  useEffect(() => {
    const fetchUserDetailsData = async () => {
      try {
        setLoading(true);
        const response = await fetchUserDetails();
        setUserDetails(response.user);
      } catch (err) {
        setError("Failed to load user details");
        console.error("Error loading user details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetailsData();
  }, []);

  useEffect(() => {
    if (userDetails) {
      setUserInfo({
        profileImage: userDetails.profileImage || "https://via.placeholder.com/150",
        fullName: userDetails.firstName + " " + userDetails.lastName || "",
        email: userDetails.email || "",
        mobile: userDetails.mobile || "",
        pincode: userDetails.pincode || "",
      });
    }
  }, [userDetails]);

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Create FormData
      const formData = new FormData();
      formData.append('profileImage', file);
      
      // Convert image to base64 for preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserInfo(prev => ({
          ...prev,
          profileImage: reader.result
        }));
      };
      reader.readAsDataURL(file);

    } catch (err) {
      setError('Failed to upload image');
      console.error('Error uploading image:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await updateUserDetails({
        firstName: userInfo.fullName.split(' ')[0],
        lastName: userInfo.fullName.split(' ')[1] || '',
        mobile: userInfo.mobile,
        pincode: userInfo.pincode,
        profileImage: userInfo.profileImage
      });

      if (response.success) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        onClose();
      } else {
        setMessage({ type: 'error', text: response.message || 'Failed to update profile' });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background Blur */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Main Popup */}
      <div className="relative bg-white bg-opacity-60 backdrop-blur-lg rounded-xl shadow-2xl z-50 w-full max-w-lg p-4 animate__animated animate__fadeInUp">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black transition-all duration-300 transform hover:scale-110"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-800">My Account</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            {error}
            <button
              className="absolute top-0 right-0 px-4 py-3"
              onClick={() => setError(null)}
            >
              <span className="text-red-500 font-semibold">×</span>
            </button>
          </div>
        )}

        {message.text && (
          <div className={`${
            message.type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700'
          } px-4 py-3 rounded relative mb-4`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-gray-800">
          {/* Profile Photo */}
          <div className="text-center mb-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              ref={fileInputRef}
            />
            <div 
              onClick={handleImageClick}
              className="cursor-pointer inline-block relative group"
            >
              <img
                src={userInfo.profileImage}
                alt="Profile"
                className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-green-400 shadow-lg transition-all duration-300 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm">Change Photo</span>
              </div>
            </div>
          </div>

          {/* Full Name */}
          <input
            type="text"
            name="fullName"
            value={userInfo.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md transition-all duration-300 transform hover:scale-105"
            required
            readOnly
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            value={userInfo.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md transition-all duration-300 transform hover:scale-105"
            required
            readOnly
          />

          {/* Mobile */}
          <input
            type="text"
            name="mobile"
            value={userInfo.mobile}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md transition-all duration-300 transform hover:scale-105"
            required
          />

          {/* Pincode */}
          <input
            type="text"
            name="pincode"
            
            value={userInfo.pincode}
            onChange={handleChange}
            placeholder="Pincode"
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md transition-all duration-300 transform hover:scale-105"
            required
          />

          {/* Save Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#32CD32] hover:bg-green-600 text-white font-semibold py-2 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default MyAccountPopup;
