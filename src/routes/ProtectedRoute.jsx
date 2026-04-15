import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

/**
 * ProtectedRoute - Role-Based Access Control
 * 
 * Checks sessionStorage for 'userRole' and only renders children
 * if the current role matches one of the allowedRoles.
 * Otherwise redirects to /login.
 */
const ProtectedRoute = ({ allowedRoles }) => {
    const userRole = sessionStorage.getItem('userRole');

    if (!userRole || !allowedRoles.includes(userRole)) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
