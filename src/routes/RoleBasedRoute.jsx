import React from 'react'
import {Outlet,Navigate} from 'react-router-dom'

const role = "admin"

const RoleBasedRoute = () => {
  return role === "admin" ? <Outlet /> : <Navigate to="/dashboard" />

}

export default RoleBasedRoute


