import {
  FaUsers,
  FaArrowTrendUp,
  FaCode,
  FaLaptopCode,
  FaBriefcase,
  FaStar
} from 'react-icons/fa6'

const stats = [
  {
    number: "500+",
    title: "Students Trained",
    icon: <FaUsers />,
    color: "from-cyan-500 to-blue-600"
  },
  {
    number: "250+",
    title: "Live Coding Sessions",
    icon: <FaLaptopCode />,
    color: "from-emerald-500 to-green-600"
  },
  {
    number: "120+",
    title: "Industry Projects",
    icon: <FaCode />,
    color: "from-purple-500 to-indigo-600"
  },
  {
    number: "90%",
    title: "Placement Assistance",
    icon: <FaBriefcase />,
    color: "from-orange-500 to-red-600"
  },
]

const Stats = () => {
  return (
    <section className='relative overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-black py-24'>
      {/* Background Glow  */}
      <div className='absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]'></div>
      <div className='absolute right-0 bottom-0 h-112.5 w-112.5 rounded-full bg-indigo-600/10 blur-[150px]'></div>

      <div className='relative mx-auto max-w-7xl px-6'>
        {/* heading  */}
        <div className='mx-auto max-w-3xl text-center'>
          <span className='bg-cyan-500/10 border border-cyan-500/30 text-sm font-semibold text-cyan-300 rounded-full px-5 py-2'>OUR IMPACT</span>
          <h2 className='mt-6 text-5xl text-white font-black leading-tight'>
            Numbers That Reflect
            <span className='block bg-linear-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent'>Student Success</span>
          </h2>
          <p className='mt-6 text-lg leading-8 text-slate-400'>Every student, project, and placement represents a journey toward becoming an industry-ready software developer.</p>
        </div>

        {/* Stats Card  */}
        <div className='mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {stats.map((stat) => {
            return (
              <div
                key={stat.title}
                className='group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-4 hover:bg-white/10 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/20'
              >
                <div className='absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan-500/20 blur-3xl transition-all group-hover:scale-150'></div>
                <div className={`mb-6 h-14 w-14 flex items-center justify-center rounded-2xl bg-linear-to-br ${stat.color} text-3xl text-white transition duration-500 group-hover:rotate-12 group-hover:scale-110`}>{stat.icon}</div>
                <h3 className='text-4xl font-black text-white'>{stat.number}</h3>
                <p className='mt-3 font-semibold text-lg text-slate-300'>{stat.title}</p>
              </div>
            )
          })}
        </div>
        
        {/* bottom section  */}
        <div className='mt-20 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl'>
          <div className='grid gap-10 lg:grid-cols-2 items-center'>
            <div>
              <div className='flex items-center gap-3 text-cyan-400'>
                <FaStar />
                <span className='font-semibold'>
                  Student Satisfaction
                </span>
              </div>
              
              <h3 className='mt-4 font-bold text-4xl text-white'>
                Helping Students Build Careers,
                <span className='text-cyan-400'>Not Just Certificates.</span>
              </h3>
              <p className='mt-6 text-slate-400 leading-8'>
                Our focus is practical learning, real-world development,
                interview preparation, and career guidance that helps students
                confidently step into the software industry.
              </p>
            </div>
            
            <div className='space-y-6'>
              <div>
                <div className='mb-2 flex justify-between text-white'>
                  <span>Course Completion</span>
                  <span>95%</span>
                </div>
                <div className='h-3 rounded-full bg-slate-800'>
                  <div className='h-3 w-[95%] rounded-full bg-linear-to-r from-cyan-400 to-blue-500'></div>
                </div>
              </div>
              <div>
                <div className='mb-2 flex justify-between text-white'>
                  <span>Project Completion</span>
                  <span>92%</span>
                </div>
                <div className='h-3 rounded-full bg-slate-800'>
                  <div className='h-3 w-[92%] rounded-full bg-linear-to-r from-purple-400 to-indigo-500'></div>
                </div>
              </div>
              <div>
                <div className='mb-2 flex justify-between text-white'>
                  <span>Interview Readiness</span>
                  <span>90%</span>
                </div>
                <div className='h-3 rounded-full bg-slate-800'>
                  <div className='h-3 w-[90%] rounded-full bg-linear-to-r from-emerald-400 to-green-500'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='mt-16 flex justify-center'>
          <div className='flex items-center gap-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-8 py-4 text-cyan-300'>
            <FaArrowTrendUp />
            <span className='font-semibold'>Growing every year with hundreds of successful students 🚀</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
