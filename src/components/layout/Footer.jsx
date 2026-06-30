import {FiInstagram,FiFacebook,FiLinkedin,FiYoutube,FiMail,FiPhone,FiMapPin} from "react-icons/fi";
import {FaUserGraduate} from 'react-icons/fa'
import {NavLink} from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mx-auto bg-slate-950 w-full text-white">
      <div className="h-80 relative flex items-start justify-between px-12 py-15">
        {/* logo  */}
        <div className='relative max-w-60 flex flex-col gap-6 justify-start '>
          <div className='relative flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold'><FaUserGraduate /></div>
            <div>
              <h1 className='text-lg font-bold text-slate-200'>YuktiTech</h1>
              <p className='text-xs font-medium text-slate-400'>Learn * Build * Grow</p>
            </div>
          </div>
          <p className="text-sm text-slate-300">Empowering students and professionals with industry-ready skills in Web Development, MERN Stack, Java, AI and Placement Training.</p>
          <div className="flex justify-start gap-4 items-center">
            <div className="bg-slate-700 p-2 rounded-lg">
              <FiInstagram className="text-md" />
            </div>
            <div className="bg-slate-700 p-2 rounded-lg">
              <FiFacebook className="text-md" />
            </div>
            <div className="bg-slate-700 p-2 rounded-lg">
              <FiLinkedin className="text-md" />
            </div>
            <div className="bg-slate-700 p-2 rounded-lg">
              <FiYoutube className="text-md" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-md text-white">Quick Links</h2>
          <div className="flex flex-col gap-3 justify-center">
            <NavLink to="/" className="text-sm text-slate-400 font-medium">Home</NavLink>
            <NavLink to="/about" className="text-sm text-slate-400 font-medium">About Us</NavLink>
            <NavLink to="/courses" className="text-sm text-slate-400 font-medium">Courses</NavLink>
            <NavLink to="/login" className="text-sm text-slate-400 font-medium">Login</NavLink>
            <NavLink to="/register" className="text-sm text-slate-400 font-medium">Register</NavLink>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-md text-white">Student Area</h2>
          <div className="flex flex-col gap-3 justify-center">
            <NavLink to="/dashboard" className="text-sm text-slate-400 font-medium">Dashboard</NavLink>
            <NavLink to="/dashboard/profile" className="text-sm text-slate-400 font-medium">Profile</NavLink>
            <NavLink to="/dashboard/my-courses" className="text-sm text-slate-400 font-medium">My Courses</NavLink>
            <NavLink to="/dashboard/settings" className="text-sm text-slate-400 font-medium">Settings</NavLink>
            <NavLink to="/admin" className="text-sm text-slate-400 font-medium">Admin Panel</NavLink>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-md text-white">Contact Us</h2>
          <div className="flex flex-col gap-3 justify-center">
            <div className="flex items-center gap-2">
              <FiMail className="text-md text-blue-400" />
              <p className="text-sm text-slate-400 font-medium">contact@yutkitech.com</p>
            </div>
            <div className="flex items-center gap-2">
              <FiPhone className="text-md text-blue-400" />
              <p className="text-sm text-slate-400 font-medium">+91 98765 43210</p>
            </div>
            <div className="flex items-center gap-2">
              <FiMapPin className="text-md text-blue-400" />
              <p className="text-md text-slate-400 font-medium">Kolkata, West Bengal, India</p>
            </div>
            <h2 className="text-md text-white">Newsletter</h2>
            <div className="flex items-center justify-center">
              <input type="email" placeholder="Enter email" className="bg-slate-800 text-slate-200 focus:ring-2 focus:ring-slate-950 px-4 py-2 text-md rounded-l-lg focus:outline-none" />
              <p className="bg-blue-500 px-2 py-2 rounded-r-lg text-white text-md">Join</p>
            </div>
          </div>
        </div>
      </div>
      <div className=" h-16 flex items-center justify-between px-12 border-t-2 border-slate-800">
        <p className="text-md text-slate-500">2026 Yuktitech, All rights reserved.</p>
        <div className="flex items-center gap-4">
          <p className="text-md text-slate-500">Privacy Policy</p>
          <p className="text-md text-slate-500">Terms & Conditions</p>
          <p className="text-md text-slate-500">Support</p>
        </div>
      </div>
    </footer>
  )
};

export default Footer;
