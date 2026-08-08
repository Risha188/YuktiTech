import {useState} from "react";
import {NavLink,useNavigate} from "react-router-dom";
import {
  FiSearch,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {FaUserGraduate} from "react-icons/fa";
import {useCourse} from "../../context/CourseContext.jsx";

const navLinks = [
  {name: "Home",path: "/"},
  {name: "About",path: "/about"},
  {name: "Courses",path: "/courses"},
  {name: "Contact",path: "/contact"},
];

const Navbar = () => {
  const [menuOpen,setMenuOpen] = useState(false);
  const {courses,search,setSearch} = useCourse();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="container mx-auto flex items-center justify-between lg:justify-evenly sm:justify-between px-6 py-4 lg:px-8">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FaUserGraduate />
          </div>

          <div>
            <h1 className="text-lg font-extrabold text-blue-700">
              YuktiTech
            </h1>
            <p className="text-xs font-semibold text-blue-600">
              Learn•Build•Grow
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({isActive}) =>
                `font-medium transition ${isActive
                  ? "text-blue-700"
                  : "text-slate-700 hover:text-blue-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Search */}
          <div className="relative w-72">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                const value = e.target.value;
                setSearch(value);

                if(!value.trim()) {
                  navigate("/");
                  return;
                }

                const matchedCourse = courses.find((course) =>
                  course.title.toLowerCase().includes(value.toLowerCase())
                );

                if(matchedCourse) {
                  navigate(`/courses?id=${matchedCourse.id}`);
                } else {
                  navigate("/courses");
                }
              }}
              placeholder="Search courses..."
              className="w-full rounded-full bg-gray-100 py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <NavLink
              to="/login"
              className="rounded-lg text-md border border-blue-600 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50"
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="rounded-lg text-md bg-blue-600 px-4 py-2 sm:text-sm text-white hover:bg-blue-700"
            >
              Register
            </NavLink>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-blue-700 lg:hidden"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t bg-white lg:hidden">

          <div className="space-y-5 p-5">

            {/* Search */}
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  navigate("/courses");
                }}
                placeholder="Search courses..."
                className="w-full rounded-full bg-gray-100 py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-300"
              />
              <p className="mt-2 text-black">{search}</p>
            </div>

            {/* Links */}
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({isActive}) =>
                    `rounded-lg px-4 py-3 font-medium ${isActive
                      ? "bg-blue-100 text-blue-700"
                      : "hover:bg-gray-100"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">

              <NavLink
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-blue-600 py-3 text-center font-semibold text-blue-600"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-blue-600 py-3 text-center font-semibold text-white"
              >
                Register
              </NavLink>

            </div>

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;