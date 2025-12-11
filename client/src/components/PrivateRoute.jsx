import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const auth = { token: localStorage.getItem('token') }; // a simple way to check for token
    return auth.token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
