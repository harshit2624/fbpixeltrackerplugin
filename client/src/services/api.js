import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api', // Adjust this to your backend URL
    headers: {
        'Content-Type': 'application/json',
    },
});

API.interceptors.request.use(req => {
    if (localStorage.getItem('token')) {
        req.headers['x-auth-token'] = localStorage.getItem('token');
    }
    return req;
});

// User
export const login = (formData) => API.post('/users/login', formData);
export const register = (formData) => API.post('/users/register', formData);
export const createUserByAdmin = (formData) => API.post('/users/create-user', formData);

// Events
export const getEvents = () => API.get('/events');

export default API;
