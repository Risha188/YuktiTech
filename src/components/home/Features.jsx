import {
  FaLaptopCode,
  FaProjectDiagram,
  FaVideo,
  FaUserGraduate,
  FaBook,
  FaBriefcase
} from "react-icons/fa"

const Features = () => {
  const Features = [
    {
      title: "Live Classes",
      icon: <FaLaptopCode />
    },
    {
      title: "Projects",
      icon: <FaProjectDiagram />
    },
    {
      title: "Recorded Sessions",
      icon: <FaVideo />
    },
    {
      title: "Mentorship",
      icon: <FaUserGraduate />
    },
    {
      title: "Assignments",
      icon: <FaBook />
    },
    {
      title: "Placement Support",
      icon: <FaBriefcase />
    },
  ]

  return (
    <section className="overflow-hidden bg-slate-950 py-14 px-6">
      <div className="flex flex-col justify-center">
        <h2 className="text-center text-4xl text-white font-semibold">Why Students Love Our Institute</h2>
        <p className="text-center text-md font-medium text-slate-400 mt-5">Everything required to become industy-ready and land your dream job.</p>
      </div>

      <div className="mx-auto mt-20 grid sm:grid-cols-2 lg:grid-cols-3 max-w-7xl gap-8">
        {Features.map((feature) => {
          return (
            <div
              key={feature.title}
              className="relative group overflow-hidden rounded-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:border-indigo-500/40 hover:bg-white/10 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/20"
            >
              {/* background-glow  */}
              <div className="absolute -top-8 -right-8 rounded-2xl h-24 w-24 bg-indigo-500/20 blur-3xl transition-all duration-500 group-hover:scale-150"></div>
              <div className="h-16 w-16 mb-6 flex items-center justify-center shadow-xl rounded-2xl text-white text-3xl bg-linear-to-br from-cyan-500 to-indigo-600 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">{feature.icon}</div>
              <h3 className="mb-3 font-bold text-2xl text-white">{feature.title}</h3>
              <p className="text-slate-300 leading-7">Build real-world projects, gain hands-on experience, and become job-ready with expert mentorship and practical learning.</p>
            </div>
          )
        })}
      </div>
    </section>
  );
};

export default Features;
