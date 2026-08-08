import {NavLink,useNavigate} from 'react-router-dom'
import {FaCode,FaLaptopCode,FaUserGraduate,FaGoogle,FaGithub} from 'react-icons/fa'
import {UserAuth} from '../../context/AuthContext.jsx';
import {useState} from 'react';

const Login = () => {
  const navigate = useNavigate();
  const {login} = UserAuth();

  const [formData,setFormData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.email || !formData.password) {
      alert("Please enter the feilds");
      return;
    }

    const user = login(formData.email,formData.password);
    if(user) {
      if(user.role === 'admin') {
        navigate("/dashboard/admin",{replace: true});
      } else {
        navigate("/dashboard",{replace: true});
      }
    } else {
      alert("Invalid login Credential");
    }
  }

  return (
    <div className='min-h-screen bg-linear-to-r from-indigo-950 via-slate-900 to-black flex items-center justify-center overflow-hidden px-4 py-10'>
      <div className='w-full max-w-7xl grid backdrop-blur-xl lg:grid-cols-2 bg-white/5 border border-white/10 overflow-hidden  rounded-3xl shadow-2xl p'>
        {/* Left Section  */}
        <div className='p-10 lg:p-16 text-white flex flex-col justify-center relative gap-3'>
          <h2 className='text-blue-400 font-semibold tracking-widest uppercase mb-3'>Trusted by Students Across India</h2>
          <span className='text-5xl text-cyan-600 font-serif tracking-widest'>Learn.</span>
          <span className='text-5xl text-sky-300 font-serif tracking-widest'>Build.</span>
          <span className='text-5xl font-serif tracking-widest mb-3'>Grow.</span>
          <p className='text-slate-300 font-medium'>Master MERN Stack, Java, Spring Boot, AI, and Full Stack Development with practical projects, mentorship and placement guidance.</p>
          <div className='space-y-2'>
            <div className='bg-white/5 p-4 rounded-xl flex flex-col gap-2 hover:translate-x-2 transition-all duration-300'>
              <FaCode className='text-blue-600 text-3xl' />
              <h2 className='font-semibold'>Live Projects</h2>
              <p className='text-sm text-slate-400'>Build real-world applications.</p>
            </div>
            <div className='bg-white/5 p-4 rounded-xl flex flex-col gap-2 hover:translate-x-2 transition-all duration-300'>
              <FaLaptopCode className='text-blue-600 text-3xl' />
              <h2 className='font-semibold'>Industry Training</h2>
              <p className='text-sm text-slate-400'>Learn from experienced developers.</p>
            </div>
            <div className='bg-white/5 p-4 rounded-xl flex flex-col gap-2 hover:translate-x-2 transition-all duration-300'>
              <FaUserGraduate className='text-blue-600 text-3xl' />
              <h2 className='font-semibold'>Placement Support</h2>
              <p className='text-sm text-slate-400'>Resume, interview & job assistance.</p>
            </div>
          </div>
        </div>

        {/* login form  */}
        <div className='bg-cyan-700 p-10 lg:p-16 text-white flex flex-col justify-center items-center relative'>
          <h2 className='text-white text-4xl font-bold mb-4'>Welcome Back👋</h2>
          <p className='text-slate-200 text-md font-medium mb-8'>Log in to continue learning</p>
          <form onSubmit={handleSubmit} className='space-y-5 w-full max-w-md'>
            <label className='text-slate-100 block font-medium mb-2'>Email address:</label>
            <input
              type="email"
              placeholder="john@gmail.com"
              name='email'
              value={formData.email}
              onChange={handleChange}
              required
              className='w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-300 outline-none text-slate-700 focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all placeholder:text-slate-700'
            />
            <label className='text-slate-100 block font-medium mb-2'>Password:</label>
            <input
              type="password"
              placeholder="password"
              name='password'
              value={formData.password}
              onChange={handleChange}
              required
              className='w-full px-4 py-3 rounded-xl bg-slate-300 border border-slate-300 outline-none text-slate-700 focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all placeholder:text-slate-700'
            />
            <div className='flex justify-between items-center text-md'>
              <label className='flex items-center gap-2 text-slate-200 cursor-pointer'>
                <input type="checkbox" className='cursor-pointer' />
                Remember me
              </label>
              <button
                type='button'
                className='text-slate-200 hover:text-slate-50 cursor-pointer'
              >Forgot Password?</button>
            </div>
            <button
              type='submit'
              className='w-full bg-linear-to-r from-blue-300 to-indigo-500 py-3 rounded-xl text-slate-700 text-lg font-semibold hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer'
            >Log In</button>
          </form>

          <div className='relative my-8'>
            <hr />
            <span className='absolute left-1/2 -translate-x-1/2 -top-3 px-4 text-slate-200 text-md'>
              OR
            </span>
          </div>
          <div className='w-full max-w-md flex items-center gap-4'>
            <button className='w-full text-lg flex items-center justify-center gap-2 bg-white/20 px-10 py-2 rounded-xl'>
              <FaGoogle />
              Google
            </button>
            <button className='w-full text-lg flex items-center justify-center gap-2 bg-white/20 px-10 py-2 rounded-xl'>
              <FaGithub />
              Github
            </button>
          </div>
          <div className='flex items-center justify-center mt-10'>
            <p className='text-slate-200 font-medium'>Don't have an account?
              <NavLink
                to="/register"
                className='text-sky-950 font-bold ml-1 underline'
              >
                Register
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
