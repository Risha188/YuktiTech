import {NavLink,useNavigate} from 'react-router-dom'
import {FaCode,FaLaptopCode,FaUserGraduate,FaGoogle,FaGithub} from 'react-icons/fa'
import {useState} from 'react';
import {UserAuth} from '../../context/AuthContext.jsx';

const Register = () => {
  const navigate = useNavigate();
  const [errors,setErrors] = useState({});
  const {register} = UserAuth();

  const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!validateForm()) return;

    const result = register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      role: formData.role
    })
    if(result === "User already exists") {
      alert(result);
      return;
    }
    alert("Registration Successful");
    navigate("/dashboard");
  }

  const [formData,setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student"
  })

  const validateForm = () => {
    const newErrors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password.trim();
    const confirmPassword = formData.confirmPassword.trim();

    if(!name) {
      newErrors.name = 'Username is required';
    } else if(name.length < 3) {
      newErrors.name = 'Username must be atleast 3 characters.'
    } else if(name.length > 30) {
      newErrors.name = "Username can't exceed 30 characters";
    }

    if(!email) {
      newErrors.email = "Email is required.";
    } else if(!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if(!password) {
      newErrors.password = "Password is required.";
    } else if(password.length < 8) {
      newErrors.password = "Password must be atleast 8 characters."
    } else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/.test(password)) {
      newErrors.password = "Password must contain uppercase, lowercase, number and special character."
    }

    if(!confirmPassword) {
      newErrors.confirmPassword = "Confirm your password.";
    } else if(password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match."
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  return (
    <div className='min-h-screen bg-linear-to-r from-indigo-950 via-slate-900 to-black flex items-center justify-center overflow-hidden px-4 py-10'>
      <div className='w-full max-w-7xl grid backdrop-blur-xl border border-white/5 bg-white/10 lg:grid-cols-2 overflow-hidden  rounded-3xl'>
        {/* Left Section  */}
        <div className='p-10 lg:p-16 text-white flex flex-col justify-center relative gap-3'>
          <h2 className='text-blue-400 font-semibold tracking-widest uppercase mb-3'>Trusted by Students Across India</h2>
          <span className='text-5xl text-cyan-600 font-serif tracking-widest'>Become</span>
          <span className='text-5xl text-sky-300 font-serif tracking-widest'>Tech</span>
          <span className='text-5xl font-serif tracking-widest mb-3'>Professional</span>
          <p className='text-slate-300 font-medium mb-8'>Join Yuktitech and gain practical skills, real world project experience, mentorship and placement support to accelerate your career.</p>
          <div className='space-y-2 flex justify-center items-center gap-2'>
            <div className='max-w-45 bg-white/5 p-4 rounded-xl flex flex-col gap-2 hover:translate-y-2 transition-all duration-300'>
              <FaCode className='text-blue-600 text-2xl' />
              <h2 className='font-semibold'>Live Projects</h2>
              <p className='text-sm text-slate-400'>Build real-world applications.</p>
            </div>
            <div className='max-w-45 bg-white/5 p-4 rounded-xl flex flex-col gap-2 hover:translate-y-2 transition-all duration-300'>
              <FaLaptopCode className='text-blue-600 text-2xl' />
              <h2 className='font-semibold'>Industry Training</h2>
              <p className='text-sm text-slate-400'>Learn from experienced developers.</p>
            </div>
            <div className='max-w-45 bg-white/5 p-4 rounded-xl flex flex-col gap-2 hover:translate-y-2 transition-all duration-300'>
              <FaUserGraduate className='text-blue-600 text-2xl' />
              <h2 className='font-semibold'>Placement Support</h2>
              <p className='text-sm text-slate-400'>Resume, interview & job assistance.</p>
            </div>
          </div>

          <div className='flex items-center justify-start gap-14 mt-10'>
            <div className='flex flex-col justify-center gap-2'>
              <span className='text-3xl font-bold text-white'>500+</span>
              <p className='text-slate-200 text-md font-medium'>Students's Trained</p>
            </div>
            <div className='flex flex-col justify-center gap-2'>
              <span className='text-3xl font-bold text-white'>50+</span>
              <p className='text-slate-200 text-md font-medium'>Real Projects</p>
            </div>
            <div className='flex flex-col justify-center gap-2'>
              <span className='text-3xl font-bold text-white'>95%</span>
              <p className='text-slate-200 text-md font-medium'>Student Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Register form  */}
        <div className='bg-cyan-700 p-10 lg:p-16 text-white flex flex-col justify-center items-center relative'>
          <h2 className='text-white text-4xl font-bold mb-4'>Create Account</h2>
          <p className='text-slate-200 text-md font-medium mb-8'>Begin your learning journey today</p>
          <form onSubmit={handleSubmit} className='space-y-5 w-full max-w-md'>
            <label className='text-slate-100 block font-medium mb-2'>Username:</label>
            <input
              type="text"
              placeholder="username"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className='w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-300 outline-none text-slate-700 focus:ring-4 focus:ring-blue-300 focus:border-blue-400 transition-all placeholder:text-slate-700'
            />
            {errors.name && (
              <p className='text-red-200 font-semibold mt-1 text-sm'>{errors.name}</p>
            )}

            <label className='text-slate-100 block font-medium mb-2'>Email address:</label>
            <input
              type="email"
              placeholder="john@gmail.com"
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-300 outline-none text-slate-700 focus:ring-4 focus:ring-blue-300 focus:border-blue-400 transition-all placeholder:text-slate-700'
            />
            {errors.email && (
              <p className='text-red-200 font-semibold mt-1 text-sm'>{errors.email}</p>
            )}

            <label className='text-slate-100 block font-medium mb-2'>Password:</label>
            <input
              type="password"
              placeholder="password"
              name='password'
              value={formData.password}
              onChange={handleChange}
              className='w-full px-4 py-3 rounded-xl bg-slate-300 border border-slate-300 outline-none text-slate-700 focus:ring-4 focus:ring-blue-300 focus:border-blue-400 transition-all placeholder:text-slate-700'
            />
            {errors.password && (
              <p className='text-red-200 font-semibold mt-1 text-sm'>{errors.password}</p>
            )}

            <label className='text-slate-100 block font-medium mb-2'>Confirm Password:</label>
            <input
              type="password"
              placeholder="confirm password"
              name='confirmPassword'
              value={formData.confirmPassword}
              onChange={handleChange}
              className='w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-300 outline-none text-slate-700 focus:ring-4 focus:ring-blue-300 focus:border-blue-400 transition-all placeholder:text-slate-700 mb-5'
            />
            {errors.confirmPassword && (
              <p className='text-red-200 font-semibold mt-1 text-sm'>{errors.confirmPassword}</p>
            )}

            <button
              type='submit'
              className='w-full bg-linear-to-r from-blue-300 to-indigo-500 py-3 rounded-xl text-slate-700 text-lg font-semibold hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer'
            >Register</button>

            <div className='flex items-center justify-center'>
              <p className='text-slate-200 font-medium'>Already have an account?
                <NavLink
                  to="/login"
                  className='text-sky-950 font-bold ml-1 underline'
                >
                  Login
                </NavLink>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

