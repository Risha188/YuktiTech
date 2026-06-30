import React from 'react'
import {Navigate,Outlet} from 'react-router-dom';
import {UserAuth} from '../context/AuthContext.jsx';

const ProtectedRoute = () => {
  const {isAuthenticated} = UserAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />

}

export default ProtectedRoute

