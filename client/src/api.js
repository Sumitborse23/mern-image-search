import axios from 'axios';

const API_URL = 'http://localhost:5000';

axios.defaults.withCredentials = true;

export const getUser = () => axios.get(`${API_URL}/auth/user`);
export const logoutUser = () => axios.get(`${API_URL}/auth/logout`);
export const getTopSearches = () => axios.get(`${API_URL}/api/top-searches`);
export const getHistory = () => axios.get(`${API_URL}/api/history`);
export const postSearch = (term) => axios.post(`${API_URL}/api/search`, { term });
export const deleteHistory = (id) => axios.delete(`${API_URL}/api/history/${id}`);