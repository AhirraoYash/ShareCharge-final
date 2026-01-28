import axios from 'axios';

const API_URL = 'http://localhost:5000/api/stations';

// Get all stations
export const fetchAllStations = async () => {
    try {
        const response = await axios.get(`${API_URL}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching stations:', error);
        throw error;
    }
};

// Get stations by pincode
export const fetchStationsByPincode = async (pincode) => {
    // console.log(pincode)
    try {
        const response = await axios.get(`${API_URL}/search/${pincode}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching stations by pincode:', error);
        throw error;
    }
};

// Add new station (Admin only)
export const addStation = async (stationData) => {
    try {
        const response = await axios.post(`${API_URL}`, stationData, {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error adding station:', error.response?.data || error.message);
        throw error;
    }
};

// Update station (Admin only)
export const updateStation = async (stationId, stationData) => {
    try {
        const response = await axios.put(`${API_URL}/${stationId}`, stationData, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error updating station:', error);
        throw error;
    }
};

// Delete station (Admin only)
export const deleteStation = async (stationId) => {
    try {
        const response = await axios.delete(`${API_URL}/${stationId}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error deleting station:', error);
        throw error;
    }
};

// Get station details by ID
export const getStationById = async (stationId) => {
    try {
        const response = await axios.get(`${API_URL}/${stationId}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching station details:', error);
        throw error;
    }
};

// Check slot availability
export const checkSlotAvailability = async (stationId, slotNumber) => {
    try {
        const response = await axios.get(`${API_URL}/${stationId}/slots/${slotNumber}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error checking slot availability:', error);
        throw error;
    }
};

// Book a slot
export const bookSlot = async (stationId, slotNumber) => {
    try {
        const response = await axios.post(`${API_URL}/${stationId}/slots/${slotNumber}/book`, {}, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error booking slot:', error);
        throw error;
    }
};

// Release a slot
export const releaseSlot = async (stationId, slotNumber) => {
    try {
        const response = await axios.post(`${API_URL}/${stationId}/slots/${slotNumber}/release`, {}, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error releasing slot:', error);
        throw error;
    }
}; 