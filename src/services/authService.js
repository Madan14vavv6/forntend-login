import axios from 'axios';

const API_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL)
  ? import.meta.env.VITE_API_BASE_URL
  : 'http://localhost:5000/api/auth';

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

const encodePassword = (password) => {
    return btoa(password);
};

export const authService = {
    register: async (userData) => {
        try {
            const encodedData = {
                ...userData,
                password: encodePassword(userData.password),
                confirmPassword: encodePassword(userData.confirmPassword)
            };
            const response = await api.post('/register', encodedData);
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    },

    login: async (credentials) => {
        try {
            const encodedCredentials = {
                ...credentials,
                password: encodePassword(credentials.password)
            };
            const response = await api.post('/login', encodedCredentials);
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    },

    logout: async () => {
        try {
            const response = await api.post('/logout');
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Logout failed'
            };
        }
    },

    getProfile: async () => {
        try {
            const response = await api.get('/profile');
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to get profile'
            };
        }
    }
};
