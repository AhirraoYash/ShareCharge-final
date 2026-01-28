import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/bookings';

// Create a new booking
export const createBooking = async (bookingData) => {
    try {
        const response = await axios.post(`${API_URL}/create`, bookingData, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to create booking' };
    }
};

// Get all bookings for logged-in user
export const getUserBookings = async () => {
    try {
        const response = await axios.get(`${API_URL}/my-bookings`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to fetch bookings' };
    }
};

// Get specific booking details
export const getBookingDetails = async (bookingId) => {
    try {
        const response = await axios.get(`${API_URL}/details/${bookingId}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to fetch booking details' };
    }
};

// Cancel a booking
export const cancelBooking = async (bookingId) => {
    try {
        const response = await axios.put(`${API_URL}/cancel/${bookingId}`, {}, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to cancel booking' };
    }
};

// Update booking status
export const updateBookingStatus = async (bookingId, status) => {
    try {
        const response = await axios.put(`${API_URL}/status/${bookingId}`, { status }, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to update booking status' };
    }
};

// Get all bookings for a specific station
export const getStationBookings = async (stationId, date) => {
    try {
        const response = await axios.get(`${API_URL}/station/${stationId}`, {
            params: { date },
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to fetch station bookings' };
    }
};

// Check slot availability
export const checkSlotAvailability = async (params) => {
    try {
        const response = await axios.get(`${API_URL}/check-availability`, {
            params,
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { success: false, message: 'Failed to check slot availability' };
    }
};

// Calculate booking price
export const calculateBookingPrice = (chargerPrice, noOfHours) => {
    return chargerPrice * noOfHours;
};

// Format booking time
export const formatBookingTime = (date) => {
    return new Date(date).toLocaleString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Helper function to check if a booking can be cancelled
export const canCancelBooking = (startTime) => {
    const now = new Date();
    const bookingTime = new Date(startTime);
    const hoursDifference = (bookingTime - now) / (1000 * 60 * 60);
    return hoursDifference >= 1;
};

// Helper function to get booking status color
export const getBookingStatusColor = (status) => {
    const statusColors = {
        pending: 'yellow',
        active: 'green',
        completed: 'blue',
        cancelled: 'red'
    };
    return statusColors[status] || 'gray';
};

// Helper function to validate booking input
export const validateBookingInput = (bookingData) => {
    const errors = {};

    if (!bookingData.stationId) {
        errors.stationId = 'Station is required';
    }
    if (!bookingData.chargerNumber) {
        errors.chargerNumber = 'Charger number is required';
    }
    if (!bookingData.startTime) {
        errors.startTime = 'Start time is required';
    }
    if (!bookingData.noOfHours || bookingData.noOfHours < 1 || bookingData.noOfHours > 6) {
        errors.noOfHours = 'Duration must be between 1 and 6 hours';
    }
    if (!bookingData.vehicleId) {
        errors.vehicleId = 'Vehicle is required';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
