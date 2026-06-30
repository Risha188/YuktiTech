import {
  FaHome,
  FaBookOpen,
  FaLaptopCode,
  FaClipboardList,
  FaUserGraduate,
  FaCog,
  FaSignOutAlt,
  FaUserCircle,
  FaBars,
  FaInfoCircle,
  FaBook,
  FaSignInAlt,
  FaUserPlus,
  FaUserCog,
  FaTachometerAlt,
  FaUser,
  FaGraduationCap
} from 'react-icons/fa'
import {NavLink,useNavigate} from 'react-router-dom'
import {UserAuth} from '../../context/AuthContext.jsx'
import {UseContext} from '../../context/CourseContext.jsx'


const Sidebar = ({open,setOpen}) => {
  const publicLinks = [
    {name: "Home",path: "/",icon: <FaHome />, linkType: 'MAIN'},
    {name: "About",path: "/about",icon: <FaInfoCircle />,linkType: 'MAIN'},
    {name: "Courses",path: "/courses",icon: <FaBook />,linkType: 'MAIN'}
  ];

  const authLinks = [
    {name: "Login",path: "/login",icon: <FaSignInAlt />,linkType: 'DASHBOARD'},
    {name: "Register",path: "/register",icon: <FaUserPlus />,linkType: 'MAIN'}
  ];

  const dashboardLinks = [
    {name: "Dashboard",path: "/dashboard",icon: <FaTachometerAlt />},
    {name: "Profile",path: "/dashboard/profile",icon: <FaUser />},
    {name: "My Courses",path: "/dashboard/my-courses",icon: <FaGraduationCap />},
    {name: "Settings",path: "/dashboard/settings",icon: <FaCog />}
  ]

  const adminLink = [
    {name: "Admin Panel",path: "/admin",icon: <FaUserCog />}
  ];
  
  const SidebarLink = ({to,icon,label})=> (
    <NavLink
    to={to}
    onClick={()=> setOpen(false)}
    className={({isActive})=> `flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-linear-to-r from-cyan-500 to-blue-500 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800 hover:text-cyan-400'}`}
    >
      <span className='text-xl'>{icon}</span>
      <span>{label}</span>
    </NavLink>
  )

  const {currentUser,isAuthenticated,logout} = UserAuth();
  const {courses} = UseContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  }

  if(!isAuthenticated) return null;

  return (
    <>
      <div className='flex fixed w-full top-0 left-0 z-40  items-center justify-between border-b border-slate-800 bg-slate-900 p-4 text-white lg:hidden'>
        <h1 className='text-xl font-bold'>Yukti Tech</h1>
        <button onClick={() => setOpen(true)} className='text-2xl'>
          <FaBars />
        </button>
      </div>

      {open && (
        <div onClick={() => setOpen(false)}
          className='fixed inset-0 z-40 lg:hidden'
        >

        </div>
      )}

      <aside className={`w-72 sticky left-0 top-0 min-h-screen bg-slate-950 border-r border-slate-800 flex flex-col justify-between ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* Logo */}
        <div>
          <div className='px-8 py-8 border-b border-slate-800'>
            <h1 className='text-3xl font-extrabold'>
              <span className='text-cyan-400'>Yukti</span>
              <span className='text-white'>Tech</span>
            </h1>
          </div>

          {/* User */}
          <div className='bg-slate-900 border border-slate-700 mx-5 mt-8 p-5 rounded-2xl'>
            <div className='flex items-center gap-4'>
              <div className='flex items-center justify-center h-12 w-12 rounded-full text-2xl bg-linear-to-r from-cyan-500 to-indigo-500'>
                <FaUserCircle />
              </div>
              <div>
                <h3 className='font-semibold text-white'>{currentUser?.name}</h3>
                <p className='text-slate-300 text-sm'>{currentUser.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}        
          <nav className='flex flex-col gap-2 mt-8 px-5'>
            {/* Public */}
            <div>
              <h2 className='mb-3 text-xs font-semibold text-slate-500 uppercase'>Main</h2>
              <div className='space-y-2'>
                {publicLinks.map((link)=> (
                  <SidebarLink 
                  key={link.path}
                  to={link.path}
                  icon={link.icon}
                  label={link.name}
                  />
                ))}
              </div>
            </div>
            
            {/* Auth */}
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase text-slate-500">
                Account
              </h2>
              <div className="space-y-2">
                {authLinks.map((link) => (
                  <SidebarLink
                    key={link.path}
                    to={link.path}
                    icon={link.icon}
                    label={link.name}
                  />
                ))}
              </div>
            </div>
            
            {/* Dashboard */}
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase text-slate-500">
                Dashboard
              </h2>
              <div className="space-y-2">
                {dashboardLinks.map((link) => (
                  <SidebarLink
                    key={link.path}
                    to={link.path}
                    icon={link.icon}
                    label={link.name}
                  />
                ))}
              </div>
            </div>
            
            {/* Admin */}
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase text-slate-500">
                Admin
              </h2>
              <div className="space-y-2">
                {adminLink.map((link) => (
                  <SidebarLink
                    key={link.path}
                    to={link.path}
                    icon={link.icon}
                    label={link.name}
                  />
                ))}
              </div>
            </div>
          </nav>
        </div>

        {/* Logout */}
        <div className='p-5 border-t border-slate-800'>
          <button
            onClick={handleLogout}
            className='w-full flex items-center justify-center cursor-pointer gap-1 bg-red-600 rounded-xl py-4 text-white text-lg font-semibold hover:bg-red-700 transition'>
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;