import {
    FaLaptopCode,
    FaProjectDiagram,
    FaVideo,
    FaUserGraduate,
    FaBook,
    FaBriefcase,
    FaArrowRight
} from "react-icons/fa"

const contents = [
    {
        title: "Live Interactive Classes",
        icon: <FaLaptopCode />,
        desc: "Attend instructor-led live coding sessions where concepts are explained with practical demonstrations."
    },
    {
        title: "Real Industry Projects",
        icon: <FaProjectDiagram />,
        desc: "Build portfolio-worthy applications that mirror real company workflows and standards."
    },
    {
        title: "Personal Mentorship",
        icon: <FaUserGraduate />,
        desc: "Receive one-on-one guidance for coding, career planing, and interview perparation."
    },
    {
        title: "Placement Assistance",
        icon: <FaBriefcase />,
        desc: "Resume reviews, mock interviews, aptitude preparation, and job referrals."
    }
]

const WhyChooseUs = () => {
    return (
        <section className="overflow-hidden bg-slate-950 py-24 px-6">
            {/* Background Glow  */}
            <div className='absolute -top-40 -left-32 h-96 w-96 bg-indigo-600/30 blur-[120px] rounded-full animate-pulse'></div>
            <div className='absolute bottom-0 right-0 h-125 w-125 bg-cyan-500/20 blur-[140px] rounded-full animate-pulse'></div>

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid gap-20 lg:grid-cols-2">
                    {/* left side  */}
                    <div className="sticky top-28 h-fit">
                        <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/20 text-sm font-semibold text-cyan-300 px-5 py-2">Why Choose Use</span>
                        <h2 className="mt-8 font-black text-white text-5xl leading-tight">
                            Learn Skills That
                            <span className="block text-5xl bg-linear-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">Companies Actually Hire For</span>
                        </h2>

                        <p className="mt-8 text-lg text-slate-400 leading-8">We don't just teach programming-we help you become an industry-ready software developer through practical learning, mentorship and placement support.</p>
                        
                        <div className="grid grid-cols-2 gap-6 mt-12">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                                <h3 className="text-4xl font-bold text-cyan-300">500+</h3>
                                <p className="mt-2 text-slate-300">Students Trained</p>
                            </div>
                            
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                                <h3 className="text-4xl font-bold text-purple-400">100+</h3>
                                <p className="mt-2 text-slate-300">Live Projects</p>
                            </div>
                            
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                                <h3 className="text-4xl font-bold text-green-400">90%</h3>
                                <p className="mt-2 text-slate-300">Placement Support</p>
                            </div>
                        </div>

                    </div>

                    {/* right side  */}
                    <div className="relative">
                        {/* Timeline  */}
                        <div className="absolute left-8 top-0 h-full w-0.5 bg-linear-to-b from-cyan-400 via-indigo-400 to-transparent"></div>
                        
                        <div className="space-y-10">
                            {contents.map((content, index)=>{
                                return (
                                    <div
                                    key={content.title}
                                    className="group realtive flex gap-8"
                                    >
                                        {/* icon  */}
                                        <div className="relative z-10 h-16 w-16 flex shrink-0 items-center justify-center bg-linear-to-br from-cyan-500 to-indigo-600 rounded-full text-white text-2xl shadow-xl  transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">{content.icon}</div>
                                        
                                        {/* card  */}
                                        <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-cyan-500/40">
                                            <span className="text-sm font-semibold text-cyan-400">0{index+1}</span>
                                            <h3 className="mt-2 text-2xl font-bold text-white">{content.title}</h3>
                                            <p className="mt-4 leading-7 text-slate-300">{content.desc}</p>
                                            <button className="mt-6 rounded-lg px-8 py-3 flex items-center gap-2 bg-cyan-600 text-white cursor-pointer transition-all duration-300 group-hover:gap-4">
                                                Learn More 
                                                <FaArrowRight />
                                            </button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs
