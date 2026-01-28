import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/vehicle';

// Get all vehicles for logged-in user
export const fetchUserVehicles = async () => {
  try {
    const response = await axios.get(`${API_URL}/all`, {
      withCredentials: true
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    throw error;
  }
};

// Add a new vehicle
export const addUserVehicle = async (vehicleData) => {
  try {
    console.log('Sending vehicle data:', vehicleData); // Log the data being sent
    const response = await axios.post(`${API_URL}/add`, vehicleData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log('Server response:', response.data); // Log the server response
    return response.data;
  } catch (error) {
    console.error('Error adding vehicle:', error.response?.data || error.message);
    console.error('Full error object:', error);
    throw error;
  }
};

// Delete a vehicle
export const deleteUserVehicle = async (vehicleId) => {
  try {
    const response = await axios.delete(`${API_URL}/delete/${vehicleId}`, {
      withCredentials: true
    });
    
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete vehicle');
    }
    
    return response.data;
  } catch (error) {
    console.error('Error deleting vehicle:', error.response?.data || error.message);
    throw error.response?.data || error;
  }
};

// Update a vehicle
export const updateUserVehicle = async (vehicleId, vehicleData) => {
  try {
    const response = await axios.put(`${API_URL}/update/${vehicleId}`, vehicleData, {
      withCredentials: true
    });
    return response.data;
  } catch (error) {
    console.error('Error updating vehicle:', error);
    throw error;
  }
};

// // 🔍 Get vehicle by number plate
// export const getVehicleByNumberPlate = async (numberPlate) => {
//   const response = await axios.get(`${API_URL}/vehicle/${numberPlate}`, {
//     withCredentials: true,
//   });
//   return response.data;
// };

// // ✏️ Update vehicle by ID
// export const updateVehicle = async (vehicleId, updatedData) => {
//   const response = await axios.put(`${API_URL}/vehicle/${vehicleId}`, updatedData, {
//     withCredentials: true,
//   });
//   return response.data;
// };

// // ❌ Delete vehicle by ID
// export const deleteVehicle = async (vehicleId) => {
//   const response = await axios.delete(`${API_URL}/vehicle/${vehicleId}`, {
//     withCredentials: true,
//   });
//   return response.data;
// };
