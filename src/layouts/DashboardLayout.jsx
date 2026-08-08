import React,{useEffect,useState} from "react";
import {Outlet,useLocation} from "react-router-dom";
import {FaBars} from "react-icons/fa";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {UserAuth} from "../context/AuthContext";

const DashboardLayout = () => {
  const {pathname} = useLocation();
  const {isAuthenticated} = UserAuth();

  const [open,setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0,0);
  },[pathname]);

  return (
    <div className="min-h-screen flex flex-col">

      <div className="flex flex-1">
        {/* Sidebar */}
        {isAuthenticated && (
          <Sidebar open={open} setOpen={setOpen} /> //close 
        )}

        {/* Main Content */}
        <main className={`flex-1 overflow-x-hidden transition-all duration-300 pt-16 lg:pt-0 ${isAuthenticated ? '' : 'w-full'}`}>
          <Outlet />
        </main>
      </div>

      {isAuthenticated && <Footer />}
    </div>
  );
};

export default DashboardLayout;