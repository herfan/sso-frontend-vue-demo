import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

export const getShiftLoadDump = async (startDate, endDate, token) => {
    try {
        const params = {};
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;

        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;

        const response = await axios.get(`${API_BASE_URL}/api/shiftloaddump`, {
            params,
            headers
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching shift load dump data:', error);
        throw error;
    }
};
