import {
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import {FaUserGraduate} from "react-icons/fa";
import {NavLink} from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Logo */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-lg">
              <FaUserGraduate />
            </div>

            <div>
              <h1 className="text-xl font-bold">YuktiTech</h1>
              <p className="text-xs text-slate-400">
                Learn • Build • Grow
              </p>
            </div>
          </div>

          <p className="text-sm leading-7 text-slate-400">
            Empowering students and professionals with industry-ready
            skills in Web Development, MERN Stack, Java, AI and Placement
            Training.
          </p>

          <div className="flex gap-3">
            {[FiInstagram,FiFacebook,FiLinkedin,FiYoutube].map(
              (Icon,index) => (
                <div
                  key={index}
                  className="rounded-lg bg-slate-800 p-2 transition hover:bg-blue-600"
                >
                  <Icon className="text-lg" />
                </div>
              )
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="mb-5 text-lg font-semibold">Quick Links</h2>

          <div className="flex flex-col gap-3">
            <NavLink to="/" className="text-slate-400 hover:text-blue-400">
              Home
            </NavLink>

            <NavLink
              to="/about"
              className="text-slate-400 hover:text-blue-400"
            >
              About Us
            </NavLink>

            <NavLink
              to="/courses"
              className="text-slate-400 hover:text-blue-400"
            >
              Courses
            </NavLink>

            <NavLink
              to="/login"
              className="text-slate-400 hover:text-blue-400"
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="text-slate-400 hover:text-blue-400"
            >
              Register
            </NavLink>
          </div>
        </div>

        {/* Student */}
        <div>
          <h2 className="mb-5 text-lg font-semibold">
            Student Area
          </h2>

          <div className="flex flex-col gap-3">
            <NavLink
              to="/dashboard"
              className="text-slate-400 hover:text-blue-400"
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/dashboard/profile"
              className="text-slate-400 hover:text-blue-400"
            >
              Profile
            </NavLink>

            <NavLink
              to="/dashboard/my-courses"
              className="text-slate-400 hover:text-blue-400"
            >
              My Courses
            </NavLink>

            <NavLink
              to="/dashboard/settings"
              className="text-slate-400 hover:text-blue-400"
            >
              Settings
            </NavLink>

            <NavLink
              to="/admin"
              className="text-slate-400 hover:text-blue-400"
            >
              Admin Panel
            </NavLink>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-5 text-lg font-semibold">
            Contact Us
          </h2>

          <div className="space-y-4">

            <div className="flex items-start gap-3">
              <FiMail className="mt-1 text-blue-400" />
              <p className="break-all text-sm text-slate-400">
                contact@yuktitech.com
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FiPhone className="mt-1 text-blue-400" />
              <p className="text-sm text-slate-400">
                +91 98765 43210
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FiMapPin className="mt-1 text-blue-400" />
              <p className="text-sm text-slate-400">
                Kolkata, West Bengal, India
              </p>
            </div>

            <div className="pt-4">
              <h3 className="mb-3 text-lg font-semibold">
                Newsletter
              </h3>

              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full rounded-l-lg bg-slate-800 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button className="rounded-r-lg bg-blue-600 px-5 text-sm font-medium hover:bg-blue-700">
                  Join
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-sm text-slate-500 md:flex-row md:text-left">

          <p>© 2026 YuktiTech. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <p className="cursor-pointer hover:text-white">
              Privacy Policy
            </p>

            <p className="cursor-pointer hover:text-white">
              Terms & Conditions
            </p>

            <p className="cursor-pointer hover:text-white">
              Support
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;