import {
  FaBookOpen,
  FaCog,
  FaSignOutAlt,
  FaUserCircle,
  FaBars,
  FaUserCog,
  FaTachometerAlt,
  FaTimes,
} from "react-icons/fa";
import {NavLink,useNavigate} from "react-router-dom";
import {UserAuth} from "../../context/AuthContext.jsx";

const Sidebar = ({open,setOpen}) => {
  const {currentUser,isAuthenticated,logout} = UserAuth();
  const navigate = useNavigate();

  const studentLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Courses",
      path: "/courses",
      icon: <FaBookOpen />,
    },
    {
      name: "Profile",
      path: "/dashboard/profile",
      icon: <FaUserCircle />,
    },
    {
      name: "Settings",
      path: "/dashboard/settings",
      icon: <FaCog />,
    },
  ];

  const adminLinks = [
    {
      name: "Admin Panel",
      path: "/dashboard/admin",
      icon: <FaUserCog />,
    },
    {
      name: "Profile",
      path: "/dashboard/profile",
      icon: <FaUserCircle />,
    },
    {
      name: "Settings",
      path: "/dashboard/settings",
      icon: <FaCog />,
    },
  ];

  const SidebarLink = ({to,icon,label}) => (
    <NavLink
      to={to}
      end={to === "/dashboard"}
      onClick={() => setOpen?.(false)}
      className={({isActive}) =>
        `flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-300 ${isActive
          ? "bg-linear-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
          : "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
        }`
      }
    >
      <span className="text-xl">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );

  const handleLogout = () => {
    logout();
    setOpen?.(false);
    navigate("/",{replace: true});
  };

  if(!isAuthenticated || !currentUser) return null;

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-800 bg-slate-900 px-4 text-white lg:hidden">
        <h1 className="text-lg font-bold sm:text-xl">
          <span className="text-cyan-400">Yukti</span>Tech
        </h1>

        <button
          onClick={() => setOpen?.((prev) => !prev)}
          className="rounded-lg p-2 text-2xl hover:bg-slate-800"
        >
          <FaBars />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72
        bg-slate-950 border-r border-slate-800 text-white
        flex flex-col justify-between
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"
          } lg:sticky lg:translate-x-0`}
      >
        <div className="flex-1 overflow-y-auto mt-5 lg:overflow-y-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-700 p-6">
            <div>
              <h2 className="text-2xl font-bold">
                {currentUser.role === "admin"
                  ? "Admin Panel"
                  : "Student Panel"}
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                {currentUser.name}
              </p>
            </div>

            <button
              onClick={() => setOpen?.(false)}
              className="lg:hidden"
            >
              <FaTimes />
            </button>
          </div>

          <nav className="mt-4 p-4">
            {currentUser.role === "student" ? (
              <div>
                <h2 className="mb-3 text-xs font-semibold uppercase text-slate-500">
                  Dashboard
                </h2>

                <div className="space-y-2">
                  {studentLinks.map((link) => (
                    <SidebarLink
                      key={link.path}
                      to={link.path}
                      icon={link.icon}
                      label={link.name}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <h2 className="mb-3 text-xs font-semibold uppercase text-slate-500">
                  Admin
                </h2>

                <div className="space-y-2">
                  {adminLinks.map((link) => (
                    <SidebarLink
                      key={link.path}
                      to={link.path}
                      icon={link.icon}
                      label={link.name}
                    />
                  ))}
                </div>
              </div>
            )}
          </nav>
        </div>

        {/* Logout */}
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-700 py-3 font-semibold transition hover:bg-red-800 cursor-pointer"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;