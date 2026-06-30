import {NavLink} from 'react-router-dom'
import {FiSearch} from 'react-icons/fi'
import {FaUserGraduate} from 'react-icons/fa'

const navLinks = [
  {name: "Home",path: "/"},
  {name: "About",path: "/about"},
  {name: "Courses",path: "/courses"},
  {name: "Contact",path: "/contact"}
]

const Navbar = () => {
  return (
    <header className='sticky top-0 z-50 shadow-md backdrop-blur-md hidden lg:block'>
      <div className='container mx-auto flex items-center justify-evenly'>
        {/* logo  */}
        <div className='flex h-20 items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white'><FaUserGraduate /></div>
            <div>
              <h1 className='text-xl font-extrabold text-blue-700'>YuktiTech</h1>
              <p className='text-xs font-bold text-blue-600'>Learn * Build * Grow</p>
            </div>
          </div>
        </div>

        {/* Navigations  */}
        <nav className='flex items-center gap-10'>
          {navLinks.map((link) => {
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({isActive}) => `text-lg font-medium transition ${isActive ? 'text-blue-900' : 'text-sky-500 hover:text-blue-500'}`}
              >
                {link.name}
              </NavLink>
            )
          })}

          {/* <button className='text-lg text-sky-500 hover:text-blue-500 font-medium'>Contact</button> */}

          {/* Sreach Bar  */}
          <div className='relative lg:w-90 md:w-60'>
            <FiSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm' />
            <input type='text' placeholder='Search courses...' className='w-full pl-9 pr-4 py-2 text-sm text-gray-700 rounded-full border border-transparent shadow-md bg-gray-100 transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none' />
          </div>

          {/* loginand register btn  */}
          <div className='flex justify-center items-center gap-3'>
            <NavLink
              to="/login"
              className="rounded-lg border border-slate-400 px-4 py-2 text-sm text-blue-700 bg-slate-100 font-bold cursor-pointer">
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="bg-blue-500 text-white font-medium text-sm rounded-lg px-4 py-2">
              Register
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

