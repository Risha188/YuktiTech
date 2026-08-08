import {NavLink,useParams,useNavigate} from "react-router-dom";
import {
  FaUser,
  FaClock,
  FaSignal,
  FaCheckCircle
} from 'react-icons/fa'
import {useCourse} from "../../context/CourseContext.jsx";
import {useState} from "react";
import {UserAuth} from "../../context/AuthContext.jsx";


const CourseDetails = () => {
  const {users,isAuthenticated} = UserAuth();
  const [showForm,setShowForm] = useState(false);
  const {id} = useParams();
  const {courses} = useCourse();
  const navigate = useNavigate();
  const course = courses.find((course) => course.id === Number(id));

  const handleEnroll = () => {
    setShowForm(true);
    navigate(`/courses/${course.id}/apply`)
  };

  if(!course) {
    return (
      <section className="min-h-screen container bg-linear-to-r from-slate-950 via-indigo-950 to-black mx-auto px-4 py-44 text-center">
        <h1 className="text-3xl font-bold text-red-700 md:text-5xl">
          Course Not Found
        </h1>
        <p className="mt-4 text-slate-200">The Course you're looking for dosn't exist.</p>
        <NavLink to="/courses" className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-800">Back to Courses</NavLink>
      </section>
    )
  } else {
    return (
      <>
        <section className="bg-slate-900 text-white py-12">
          <div className="bg-white/5 mx-34 rounded-2xl md:p-20 p-12">
            <div className="container md:py-6">
              <span className="rounded-lg bg-blue-600 px-4 py-2 text-lg">{course.category}</span>
            </div>
            <h1 className="mt-2 text-3xl font-bold md:text-5xl">{course.title}</h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-slate-300 md:text-lg">{course.description}</p>
            {/* stats  */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-lg bg-slate-700 p-4">
                <FaUser className="text-blue-400" />
                <span>{course.students}</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-slate-700 p-4">
                <FaClock className="text-blue-400" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-slate-700 p-4">
                <FaSignal className="text-blue-400" />
                <span>{course.level}</span>
              </div>
            </div>
          </div>
        </section>

        {/* content */}
        <section className="bg-slate-900 text-white py-12 px-34 container mx-auto">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* sidebar */}
            <div className="order-1 lg:order-2">
              <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-lg lg:sticky lg:top-24">
                <h3 className="text-3xl font-bold text-blue-600 md:text-4xl">{course.price}</h3>
                <p className="mt-2 text-slate-500">One-time enrollment fee</p>
                <div className="mt-2 space-y-2 border-t pt-6">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Duration</span>
                    <span className="text-slate-900 font-medium">{course.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Level</span>
                    <span className="text-slate-900 font-medium">{course.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Students</span>
                    <span className="text-slate-900 font-medium">{course.students}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Projects</span>
                    <span className="text-slate-900 font-medium">20+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Certification</span>
                    <span className="text-slate-900 font-medium">Included</span>
                  </div>
                </div>
                <button onClick={handleEnroll} className="bg-blue-600 text-white font-bold w-full mt-8 py-3 rounded-lg hover:bg-blue-800 cursor-pointer">Enroll Now</button>
                <NavLink to="/courses" className="mt-5 inline-block rounded-lg w-full bg-blue-600 px-6 py-3 font-medium text-white text-center hover:bg-blue-800">Browse More Courses</NavLink>
              </div>
            </div>

            {/* main content */}
            <div className="order-2 lg:order-1 lg:col-span-2">
              <img
                src={course.image}
                alt={course.title}
                loading="lazy"
                className="h-64 w-full rounded-xl object-cover shadow-lg md:h-113.5"
              />

              {/* ABOUT */}
              <div>
                <h2>About the course</h2>
                <p>{course.description}</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis quae eius sapiente iure necessitatibus nam.</p>
              </div>

              {/* learning outcomes  */}
              <div>
                <h2>What You'll Learn</h2>

                <div className="flex flex-wrap gap-4">
                  {[
                    "Industrial Standard Development WorkFlow",
                    "API Integration",
                    "Git & Github"
                  ].map((item) => {
                    return (
                      <span
                        key={item}
                        className="rounded-full px-4 py-2 border border-blue-200 bg-blue-50 text-sm text-blue-900 font-medium mt-3"
                      >
                        {item}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }
};

export default CourseDetails;
