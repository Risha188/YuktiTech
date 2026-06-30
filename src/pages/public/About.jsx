import {
  FaGraduationCap,
  FaLaptopCode,
  FaUsers,
  FaBullseye,
  FaAward,
  FaRocket,
  FaCode,
  FaUserGraduate,
} from 'react-icons/fa'

import {NavLink} from 'react-router-dom'

const About = () => {
  return (
    <div className='min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 text-white'>
      {/* Hero Section */}
      <section className='max-w-7xl mx-auto px-6 py-24'>
        {/* left part  */}
        <div className='grid lg:grid-cols-2 gap-14 items-center'>
          <div>
            <p className='text-cyan-400 tracking-[6px] font-semibold mb-4'>ABOUT OUR PLATFORM</p>

            <h1 className='text-5xl lg:text-6xl leading-tight font-extrabold'>
              Learn Skills.
              <br />
              <span className='text-cyan-400'>Build Projects.</span>
              <br />
              Launch Your Career.
            </h1>
            <p className='text-slate-300 text-lg leading-8 mt-8'>We believe every student deserves quality education with real-world practical experience. Our platform helps aspiring developers master modern technologies like MERN Stack, Java, Spring Boot, Artificial Intelligence and Data Structures through industry-level projects and mentorship.</p>
            <div className='flex flex-wrap gap-5 mt-10'>
              <NavLink
                to="/courses"
                className="px-8 py-3 rounded-xl bg-cyan-500 text-black transition font-semibold hover:bg-cyan-400"
              >
                Explore Courses
              </NavLink>
              <NavLink
                to="/contact"
                className="border border-cyan-500 bg-transparent text-white font-semibold rounded-xl px-8 py-3 transition hover:bg-cyan-500/30"
              >
                Contact Us
              </NavLink>
            </div>
          </div>

          {/* right part */}
          <div className='grid grid-cols-2 gap-6'>
            <div className='bg-white/10 backdrop-blur-lg rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-2'>
              <FaLaptopCode className='text-5xl text-cyan-400 mb-5' />
              <h3 className='font-bold text-3xl'>100+</h3>
              <p className='text-slate-300 mt-2'>Real Projects</p>
            </div>
            <div className='bg-white/10 backdrop-blur-lg rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-2'>
              <FaUsers className='text-5xl text-blue-400 mb-5' />
              <h3 className='font-bold text-3xl'>5000+</h3>
              <p className='text-slate-300 mt-2'>Students</p>
            </div>
            <div className='bg-white/10 backdrop-blur-lg rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-2'>
              <FaAward className='text-5xl text-yellow-400 mb-5' />
              <h3 className='font-bold text-3xl'>95%</h3>
              <p className='text-slate-300 mt-2'>Placement Success</p>
            </div>
            <div className='bg-white/10 backdrop-blur-lg rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-2'>
              <FaRocket className='text-5xl text-pink-400 mb-5' />
              <h3 className='font-bold text-3xl'>24/7</h3>
              <p className='text-slate-300 mt-2'>Learning Access</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className='max-w-7xl mx-auto px-6 py-20'>
        <div className='text-center mb-16'>
          <h3 className='font-bold text-4xl'>Our Mission</h3>
          <p className='text-slate-300 max-w-3xl mx-auto text-lg mt-5'>Our mission is to bridge the gap between academic learning and industry expectations by providing practical knowledge, live projects, mentorship, and career guidance.</p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
          <div className='bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:bg-cyan-500/10 transition'>
            <FaCode className='text-4xl text-cyan-400 mb-5' />
            <h3 className='font-bold text-2xl mb-3'>Practical Learning</h3>
            <p className='text-slate-400'>Learn by building real-world applications and solving practical challenges.</p>
          </div>
          <div className='bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:bg-cyan-500/10 transition'>
            <FaGraduationCap className='text-4xl text-blue-400 mb-5' />
            <h3 className='font-bold text-2xl mb-3'>Expert Mentorship</h3>
            <p className='text-slate-400'>Learn directly from experienced software engineers and industry professionals.</p>
          </div>
          <div className='bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:bg-cyan-500/10 transition'>
            <FaBullseye className='text-4xl text-green-400 mb-5' />
            <h3 className='font-bold text-2xl mb-3'>Career Focused</h3>
            <p className='text-slate-400'>Resume preparation, interview practice, mock tests and placement support.</p>
          </div>
          <div className='bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:bg-cyan-500/10 transition'>
            <FaUserGraduate className='text-4xl text-pink-400 mb-5' />
            <h3 className='font-bold text-2xl mb-3'>Student Success</h3>
            <p className='text-slate-400'>We are commited to helping every student achieve their dream career in technology.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='px-6 py-24'>
        <div className='max-w-5xl mx-auto px-8 py-16 bg-linear-to-r from-cyan-600 to-indigo-700 text-center rounded-3xl shadow-2xl'>
          <h3 className='text-4xl font-bold mb-6'>Ready to Start Your Journey?</h3>
          <p className='text-slate-100 max-w-3xl mx-auto mb-10 text-lg'>Join thousands of students learning modern technologies and building successful careers with practical, project-based education.</p>
          <NavLink
            to="/register"
            className="bg-white text-indigo-700 font-bold px-10 py-4 rounded-xl hover:bg-slate-300 transition-all duration-300"
          >
            Get Started Today
          </NavLink>
        </div>
      </section>
    </div>
  )
}

export default About;