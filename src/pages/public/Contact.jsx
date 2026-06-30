import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkedAlt,
    FaClock,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaGithub,
    FaPaperPlane
} from 'react-icons/fa'

const Contact = () => (
    <div className='min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 text-white'>
        {/* Hero Section */}
        <section className='max-w-7xl mx-auto px-6 py-24 text-center'>
            <h4 className='uppercase text-cyan-400 tracking-[6px] font-semibold mb-4'>Contact Us</h4>
            <h1 className='text-5xl md:text-6xl font-extrabold'>
                We'd Love to
                <span className='text-cyan-400'> Hear From You</span>
            </h1>
            <p className='max-w-3xl text-slate-300 mx-auto leading-8 text-lg mt-6'>Have a question about our courses, projects, placements or mentorship? Send us a message and our team will get back to you as soon as possible.</p>
        </section>

        {/* Main */}
        <section className='max-w-7xl mx-auto px-6 pb-24'>
            <div className='grid lg:grid-cols-2 gap-10'>
                {/* left side  */}
                <div className='space-y-6'>
                    <div className='bg-white/10 border border-white/10 rounded-3xl backdrop-blur-xl p-8 hover:-translate-y-2 transition duration-300'>
                        <h2 className='text-3xl font-bold mb-8'>Get in Touch</h2>
                        <div className='space-y-6'>
                            <div className='flex gap-5 items-center'>
                                <div className='bg-cyan-500 p-4 rounded-xl'>
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h3 className='font-bold text-lg'>Phone</h3>
                                    <p className='text-slate-300'>+91 98765 43210</p>
                                </div>
                            </div>
                            <div className='flex gap-5 items-center'>
                                <div className='bg-blue-500 p-4 rounded-xl'>
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h3 className='font-bold text-lg'>Email</h3>
                                    <p className='text-slate-300'>support@learnhub.com</p>
                                </div>
                            </div>
                            <div className='flex gap-5 items-center'>
                                <div className='bg-pink-500 p-4 rounded-xl'>
                                    <FaMapMarkedAlt />
                                </div>
                                <div>
                                    <h3 className='font-bold text-lg'>Address</h3>
                                    <p className='text-slate-300'>Kolkata, West Bengal, India</p>
                                </div>
                            </div>
                            <div className='flex gap-5 items-center'>
                                <div className='bg-green-500 p-4 rounded-xl'>
                                    <FaClock />
                                </div>
                                <div>
                                    <h3 className='font-bold text-lg'>Working Hours</h3>
                                    <p className='text-slate-300'>Mon - Sat : 9:00 AM - 7:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* social */}
                    <div className='bg-white/10 rounded-3xl p-8 backdrop-blur-xl border border-white/10'>
                        <h3 className='text-2xl font-bold mb-6'>Follow Us</h3>
                        <div className='flex gap-8'>
                            <button className='h-14 w-14 bg-blue-600 rounded-xl flex items-center justify-center hover:scale-110 transition duration-300'>
                                <FaFacebookF className='text-2xl' />
                            </button>
                            <button className='h-14 w-14 bg-pink-600 rounded-xl flex items-center justify-center hover:scale-110 transition duration-300'>
                                <FaInstagram className='text-2xl' />
                            </button>
                            <button className='h-14 w-14 bg-sky-600 rounded-xl flex items-center justify-center hover:scale-110 transition duration-300'>
                                <FaLinkedinIn className='text-2xl' />
                            </button>
                            <button className='h-14 w-14 bg-slate-900 rounded-xl flex items-center justify-center hover:scale-110 transition duration-300'>
                                <FaGithub className='text-2xl' />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className='bg-white/10 rounded-3xl p-8 backdrop-blur-xl border border-white/10'>
                    <h2 className='text-3xl font-bold mb-8'>Send a Message</h2>
                    <div className='space-y-6'>
                        <div className='grid md:grid-cols-2 gap-5'>
                            <input 
                            type='text'
                            placeholder='Full Name'
                            className='bg-slate-800 border border-slate-700 px-5 py-4 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500'
                            />
                            <input
                                type='email'
                                placeholder='Email Address'
                                className='bg-slate-800 border border-slate-700 px-5 py-4 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500'
                            />
                        </div>
                        <input
                            type='text'
                            placeholder='Subject'
                            className='w-full bg-slate-800 border border-slate-700 px-5 py-4 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500'
                        />
                        <textarea 
                        rows="6" 
                        placeholder='Write your message....'
                            className='w-full bg-slate-800 resize-none border border-slate-700 px-5 py-4 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500'
                        ></textarea>
                        <button className='flex justify-center items-center gap-3 rounded-xl py-4 bg-linear-to-r from-cyan-500 to-indigo-600 text-white w-full text-lg font-semibold cursor-pointer hover:scale-[1.02] transition duration-300'>
                            <FaPaperPlane />
                            Send Message
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
)

export default Contact;