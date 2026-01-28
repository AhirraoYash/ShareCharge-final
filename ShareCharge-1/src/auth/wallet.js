import axios from 'axios';

const API_URL = 'http://localhost:5000/api/wallet';

// Add money to wallet
export const addMoney = async (amount) => {
    try {
         
        const response = await axios.post(`${API_URL}/add`, {
            amount
        }, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to add money' };
    }
};

// Get wallet balance
export const getBalance = async () => {
    try {
        const response = await axios.get(`${API_URL}/balance`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to get balance' };
    }
};

// balanceUsingUserId
export const balanceUsingUserId = async (userid) => {
    try {
         
        const response = await axios.get(`${API_URL}/balanceUsingUserId`, {
            params: { userid }, // 👈 query parameter
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to get balance' };
    }
};


// Get transaction history
export const getTransactions = async () => {
    try {
        console.log("auth wallet.get")
        const response = await axios.get(`${API_URL}/transactions`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to get transactions' };
    }
};

// Check balance
export const checkBalance = async (amount) => {
    try {
        const response = await axios.post(`${API_URL}/check-balance`, { amount }, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to check balance' };
    }
};
