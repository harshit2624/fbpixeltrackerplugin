import React from 'react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const auth = {
        token: localStorage.getItem('token'),
        role: localStorage.getItem('role')
    };

    if (!auth.token) {
        return <Navigate to="/login" />;
    }

    if (auth.role !== 'admin') {
        return <Navigate to="/" />; // Or a "Not Authorized" page
    }

    return children;
};

export default AdminRoute;
