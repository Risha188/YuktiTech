import React from 'react'
import {Outlet,Navigate} from 'react-router-dom'
import {UserAuth} from '../context/AuthContext'

const role = "admin"

const RoleBasedRoute = () => {
  const {currentUser} = UserAuth();
  if(!currentUser) {
    return <Navigate to="/login" replace />
  }

  if(currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }
  
  return <Outlet />
  // return role === "admin" ? <Outlet /> : <Navigate to="/dashboard" />

}

export default RoleBasedRoute


