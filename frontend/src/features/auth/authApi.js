import apiClient from '../../services/apiClient';

export const registerUser = (payload) => apiClient.post('/auth/register', payload);
export const loginUser = (payload) => apiClient.post('/auth/login', payload);
export const logoutUser = () => apiClient.post('/auth/logout');
export const verifyEmail = (token) => apiClient.post('/auth/verify-email', { token });
export const forgotPassword = (email) => apiClient.post('/auth/forgot-password', { email });
export const resetPassword = (payload) => apiClient.post('/auth/reset-password', payload);
export const fetchMe = () => apiClient.get('/auth/me');
