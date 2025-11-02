import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';

export const dialCall = async (targetNumber, amdStrategy) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/dial`, {
            targetNumber,
            amdStrategy,
        });
        return response.data;
    } catch (error) {
        console.error('Error dialing call:', error);
        throw error;
    }
};

export const getCallHistory = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/call-history`);
        return response.data;
    } catch (error) {
        console.error('Error fetching call history:', error);
        throw error;
    }
};