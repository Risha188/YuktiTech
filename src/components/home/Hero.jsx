import {NavLink} from 'react-router-dom'
import {
  FaNodeJs,
  FaDatabase,
  FaReact,
  FaArrowRight
} from 'react-icons/fa'
import {SiMongodb,SiExpress} from "react-icons/si";

const Hero = () => {
  return (
    <section className='relative bg-linear-to-br from-indigo-950 via-slate-900 to-black overflow-hidden text-white'>
      {/* Background Glow  */}
      <div className='absolute -top-40 -left-32 h-96 w-96 bg-indigo-600/30 blur-[120px] rounded-full animate-pulse'></div>
      <div className='absolute bottom-0 right-0 h-125 w-125 bg-cyan-500/20 blur-[140px] rounded-full animate-pulse'></div>
      <div className='container mx-auto px-6 lg:px-10 py-20'>
        <div className='grid lg:grid-cols-2 items-center gap-16'>

          {/* left section  */}
          <div>
            <span className='inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur-md'><span className='float'>🪄</span>MERN Stack Development Program</span>

            <h1 className='mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight'>
              Become a {" "}
              <span className='text-cyan-500'>Full Stack</span>
              <br />
              Developer in
              <span className='text-cyan-500'> 6 months.</span>
            </h1>
            <p className='mt-8 text-lg leading-8 text-slate-300 max-w-xl '>Learn the complete MERN Stack from scratch with industry projects,
              live classes, interview preparation, resume building, Git, GitHub,
              deployment, and placement assistance.</p>

            <div className='mt-10 flex flex-wrap gap-5'>
              <NavLink
                to="/courses"
                className="group flex items-center gap-3 font-semibold bg-indigo-600 rounded-xl px-8 py-4 transition-all duration-300 hover:scale-105 hover:bg-indigo-500"
              >
                Explore Courses <FaArrowRight className='transition group-hover:translate-x-1' />
              </NavLink>

              <NavLink
                to="/register"
                className="bg-white/10 px-8 py-4 rounded-xl border border-slate-500 hover:scale-105 font-semibold hover:bg-white/20 transition-all duration-300 "
              >
                Join New Batch
              </NavLink>
            </div>

            {/* Stats  */}
            <div className='mt-16 grid grid-cols-3 gap-5'>
              <div className='rounded-2xl border p-5 border-white/10 bg-white/5 text-center hover:translate-y-2 hover:bg-white/10 transition'>
                <h2 className='text-3xl font-bold text-cyan-300'>500+</h2>
                <p className='mt-2 text-slate-300'>Students</p>
              </div>
              <div className='rounded-2xl border p-5 border-white/10 bg-white/5 text-center hover:translate-y-2 hover:bg-white/10 transition'>
                <h2 className='text-3xl font-bold text-purple-400'>100+</h2>
                <p className='mt-2 text-slate-300'>Projects</p>
              </div>
              <div className='rounded-2xl border p-5 border-white/10 bg-white/5 text-center hover:translate-y-2 hover:bg-white/10 transition'>
                <h2 className='text-3xl font-bold text-green-400'>90%</h2>
                <p className='mt-2 text-slate-300'>Success Rate</p>
              </div>
            </div>
          </div>

          {/* right section  */}
          <div className='relative hidden lg:flex items-center justify-center'>
            <div className='w-full max-x-lg rounded-3xl p-8 backdrop-blur-xl shadow-2xl border border-white/10 bg-white/10'>
              <div className='flex gap-2 mb-6'>
                <div className='h-3 w-3 rounded-full bg-red-400'></div>
                <div className='h-3 w-3 rounded-full bg-yellow-400'></div>
                <div className='h-3 w-3 rounded-full bg-green-400'></div>
              </div>

              <pre className='text-sm text-slate-300 leading-8 overflow-hidden'>
                {`const developer = {
                name: "You",
                skills: [
                  "MongoDB",
                  "Express",
                  "React",
                  "Node.js"
                ],
                hired: true
              }
              console.log("🚀Dream Job");`}
              </pre>

              <div className='flex mt-10 justify-around text-5xl'>
                <FaReact className='text-cyan-400 animate-spin [animation-duration:10s]' />
                <FaNodeJs className='text-white hover:scale-125 transition' />
                <SiMongodb className='text-green-400 hover:scale-125 transition' />
                <SiExpress className='text-green-500 hover:scale-125 transition' />
                <FaDatabase className='text-yellow-500 hover:scale-125 transition' />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
};

export default Hero;




