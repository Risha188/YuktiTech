import {useEffect, useState} from "react";
import {Outlet,useLocation} from 'react-router-dom'
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import {UserAuth} from "../context/AuthContext.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";

const MainLayout = () => {
  const [open, setOpen] = useState(false);
  const {pathname} = useLocation();
  const {isAuthenticated} = UserAuth();

  useEffect(() => {
    window.scrollTo(0,0);
  },[pathname])
  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthenticated && <Navbar />}

      <main className={`grow ${isAuthenticated ? 'flex' : ''}`}>
        {isAuthenticated && <Sidebar open={open} setOpen={setOpen} />}
        <div className={`transition-all duration-300 ${isAuthenticated ? 'flex-1 overflow-x-hidden' : 'w-full'}`}>
          <Outlet />
        </div>
      </main>

      {!isAuthenticated && <Footer />}
    </div>
  )
};

export default MainLayout;
