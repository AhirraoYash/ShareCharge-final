import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const signup = async (userData) => {
  try {
    console.log(userData,"userData in user.js");
    const response = await axios.post(`${API_URL}/signup`, userData);
    console.log(response, "called user.js");
    return response.data;
  } catch (error) {
    if(error.response.status===400){
        alert(error.response.data.message);
    }else{ 
    console.error("Signup failed:", error.response?.data || error.message);
    throw error;
    }
  }
};


// Login function
export const login = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/login`, userData, {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (response.data.success) {
            // Store necessary user data
            if (response.data.user) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userId', response.data.user._id);
            }
        }
        
        return response.data;
    } catch (error) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userId');
        return {
            success: false,
            message: error.response?.data?.message || 'Login failed in user.js '
        };
    }
};

//Check Session
export const checkSession = async () => {
     
    const res = await axios.get(`${API_URL}/checkSession`, {
      withCredentials: true,
    });
    console.log(res.data.authenticated,"User Auth Status in user.js")
    return res.data.authenticated;
  };

//fetch user details
export const fetchUserDetails = async () => {
  const response = await axios.get(`${API_URL}/fetchUserDetails`, {
    withCredentials: true,
  });
  console.log(response.data,"User Details in user.js")
  return response.data;
};


//update user details
export const updateUserDetails = async (userData) => {
  try {
    let imageUrl = userData.profileImage;

    // If the profileImage is a base64 string (new upload), upload it first
    if (imageUrl && imageUrl.startsWith('data:image')) {
      // Convert base64 to file
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Create FormData and append image
      const formData = new FormData();
      formData.append('profileImage', blob, 'profile.jpg');

      try {
        // Upload image
        const uploadResponse = await axios.post(`${API_URL}/upload-profile-image`, formData, {
          withCredentials: true,
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });

        if (uploadResponse.data.success) {
          imageUrl = uploadResponse.data.imageUrl;
        } else {
          throw new Error(uploadResponse.data.message || 'Failed to upload image');
        }
      } catch (uploadError) {
        console.error('Error uploading image:', uploadError);
        throw new Error('Failed to upload profile image');
      }
    }

    // Update user details with the image URL
    const response = await axios.put(
      `${API_URL}/updateUserDetails`,
      {
        ...userData,
        profileImage: imageUrl
      },
      { 
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error updating user details:', error);
    throw error;
  }
};
//get All User
export const getAllUsers=async()=>{
  const response = await axios.get(`${API_URL}/getAllUsers`, { 
    withCredentials: true,
    params: {
      userId: localStorage.getItem('userId')
    }
  });
  return response.data;
}

//Delete user
export const deleteUser = async (userId) => {
  try {
    console.log('Attempting to delete user with ID:', userId);
    const response = await axios.delete(`${API_URL}/deleteUser/${userId}`, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log('Delete response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Delete user error:', error.response?.data || error.message);
    throw error;
  }
};

// Update subscription status
export const updateSubscription = async () => {
  try {
    const response = await axios.post(`${API_URL}/updateSubscription`, {}, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating subscription:', error);
    throw error;
  }
};

// Get current user
export const getCurrentUser = async () => {
  try {
    const response = await axios.get(`${API_URL}/getCurrentUser`, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error getting current user:', error);
    throw error;
  }
};

// Logout function
export const logout = async () => {
  try {
    const response = await axios.post(`${API_URL}/logout`, {}, { 
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    // Clear any stored data
    localStorage.clear();
    sessionStorage.clear();
    
    return response.data;
  } catch (error) {
    console.error("Logout error:", error);
    // Even if the backend call fails, we still want to clear the frontend state
    localStorage.clear();
    sessionStorage.clear();
    throw error;
  }
};
