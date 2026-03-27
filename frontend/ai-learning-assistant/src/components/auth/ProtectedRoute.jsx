import React from 'react'
import AppLayout from '../layout/AppLayout';
import { Navigate, Outlet } from 'react-router-dom';
import { OrbitProgress } from 'react-loading-indicators';

const ProtectedRoute = () => {
    const isAuthenticated = true;
    const isLoading = false;

    if(isLoading){
        return (
            <div className="flex items-center justify-center h-screen"><OrbitProgress color="#32cd32" /></div>
        );
    }

  return isAuthenticated? (
    <AppLayout>
        <Outlet />
    </AppLayout>
  ) :
  (
    <Navigate to="/login" replace/>
  );
}

export default ProtectedRoute