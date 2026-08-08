import {NavLink} from "react-router-dom";
import {useCourse} from "../../context/CourseContext.jsx";
import CourseCard from "../../components/courses/CourseCard.jsx";
import {useSearchParams} from "react-router-dom";
import {useEffect} from "react";

const Courses = () => {
  const {courses,filteredCourses,search,setSearch} = useCourse();
  const [searchParams] = useSearchParams();
  
  useEffect(() => {
    const id = searchParams.get("id");

    if(id) {
      const element = document.getElementById(`course-${id}`);

      if(element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  },[searchParams,filteredCourses]);
  return (
    <div className="min-h-screen bg-linear-to-r from-slate-950 via-slate-950 to-black text-white">
      {/* Hero Section */}
      <section className="px-4 pt-24 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl bg-linear-to-r from-blue-700 via-indigo-700 to-purple-700 px-6 py-14 sm:px-10 sm:py-20">
          <div className="text-center">
            <span className="rounded-full bg-white/20 px-4 py-2 text-sm sm:text-base">
              🪄 Explore Courses
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Learn Industry Ready Skills
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base text-blue-100 sm:text-lg">
              Master modern web development with practical projects,
              mentorship and real-world implementation.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-blue-500/20 bg-white/10 p-8 text-center shadow-lg">
            <h2 className="text-4xl font-bold text-blue-500 sm:text-5xl">
              {courses.length}
            </h2>
            <p className="mt-2 text-slate-300">Available Courses</p>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-white/10 p-8 text-center shadow-lg">
            <h2 className="text-4xl font-bold text-blue-500 sm:text-5xl">
              500+
            </h2>
            <p className="mt-2 text-slate-300">Students</p>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-white/10 p-8 text-center shadow-lg">
            <h2 className="text-4xl font-bold text-blue-500 sm:text-5xl">
              90%
            </h2>
            <p className="mt-2 text-slate-300">Success Rate</p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold sm:text-5xl">
              Our Courses
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              Learn from beginner to advanced with guided mentorship and
              project-based learning.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <div
                  key={course.id}
                  id={`course-${course.id}`}
                >
                  <CourseCard course={course} />
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <h2 className="text-2xl font-bold text-slate-700">No courses found</h2>
                <p className="mt-2 text-slate-500">Try searching with another keyword</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-10 sm:py-20">
          <h2 className="text-3xl font-bold sm:text-5xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-300">
            Join our MERN Stack batch and start building production-ready
            applications.
          </p>

          <NavLink
            to="/register"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700"
          >
            Join Next Batch
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Courses;