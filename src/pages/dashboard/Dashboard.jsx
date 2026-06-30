import {
    FaUserCircle,
    FaEnvelope,
    FaCalendarAlt,
    FaBookOpen,
    FaUserGraduate,
    FaChartLine,
    FaLaptopCode
} from 'react-icons/fa'
import {UserAuth} from '../../context/AuthContext.jsx'

const Dashboard = () => {
    const {currentUser} = UserAuth();

    return (
        <div className='min-h-screen max-w-9xl w-full bg-slate-950 text-white p-6 lg:p-10'>
            {/* Header */}
            <div className='mb-10'>
                <h1 className='text-4xl font-semibold'>
                    Welcome,
                    <span className='text-cyan-400'>
                        {" "}
                        {currentUser?.name || "student"}
                    </span>
                    👋
                </h1>
                <p className='text-slate-300 mt-3'>
                    Here is an overview of your learning journey.
                </p>
            </div>

            {/* Profile */}
            <div className='grid lg:grid-cols-3 gap-8'>
                <div className='bg-slate-900 border border-slate-700 rounded-3xl p-8'>
                    <div className='flex flex-col items-center '>
                        <div className='w-28 h-28 rounded-full bg-linear-to-r from-cyan-500 to-indigo-600 flex items-center justify-center text-5xl mb-6'>
                            <FaUserCircle />
                        </div>
                        <h2 className='text-2xl font-bold'>{currentUser?.name}</h2>
                        <p className='text-slate-300'>Student</p>
                    </div>

                    <div className='mt-10 space-y-5'>
                        <div className='flex items-center gap-4'>
                            <FaEnvelope className='text-cyan-400' />
                            <h3>{currentUser?.email}</h3>
                        </div>
                        <div className='flex items-center gap-4'>
                            <FaCalendarAlt className='text-cyan-400' />
                            <h3>Joined Recently</h3>
                        </div>
                    </div>
                </div>
                
                {/* Stats */}
                <div className='lg:col-span-2 grid sm:grid-cols-2 gap-6'>
                    <div className='bg-slate-900 border border-slate-700 rounded-3xl p-6 hover:border-cyan-600'>
                        <FaBookOpen className='text-5xl text-cyan-500 mb-4' />
                        <h3 className='text-4xl font-bold'>{currentUser?.enrolledCourses?.length || 0}</h3>
                        <p className='text-slate-300 mt-2'>Enrolled Courses</p>
                    </div>
                    <div className='bg-slate-900 border border-slate-700 rounded-3xl p-6 hover:border-cyan-600'>
                        <FaLaptopCode className='text-5xl text-blue-500 mb-4' />
                        <h3 className='text-4xl font-bold'>0</h3>
                        <p className='text-slate-300 mt-2'>Completed Projects</p>
                    </div>
                    <div className='bg-slate-900 border border-slate-700 rounded-3xl p-6 hover:border-cyan-600'>
                        <FaUserGraduate className='text-5xl text-green-500 mb-4' />
                        <h3 className='text-4xl font-bold'>Beginner</h3>
                        <p className='text-slate-300 mt-2'>Current Level</p>
                    </div>
                    <div className='bg-slate-900 border border-slate-700 rounded-3xl p-6 hover:border-cyan-600'>
                        <FaChartLine className='text-5xl text-pink-500 mb-4' />
                        <h3 className='text-4xl font-bold'>0%</h3>
                        <p className='text-slate-300 mt-2'>Overall Progress</p>
                    </div>
                </div>
            </div>
            {/* User Details */}
            <div className='mt-12 bg-slate-900 border border-slate-700 p-8 rounded-3xl'>
                <h2 className='text-3xl font-bold mb-8'>
                    User Information
                </h2>
                <div className='grid md:grid-cols-2 gap-6'>
                    <div>
                        <p className='text-slate-400'>Full Name</p>
                        <h3 className='text-xl font-bold'>{currentUser?.name}</h3>
                    </div>
                    <div>
                        <p className='text-slate-400'>Email Address</p>
                        <h3 className='text-xl font-bold'>{currentUser?.email}</h3>
                    </div>
                    <div>
                        <p className='text-slate-400'>Role</p>
                        <h3 className='text-xl font-bold'>Student</h3>
                    </div>
                    <div>
                        <p className='text-slate-400'>Account Status</p>
                        <h3 className='text-green-400 font-semibold'>Active</h3>
                    </div>
                </div>
            </div>
            
            {/* Courses */}
            <div className='mt-12 bg-slate-900 border border-slate-700 p-8 rounded-3xl'>
                <h2 className='text-3xl font-bold mb-6'>My Courses</h2>
                {currentUser?.enrolledCourses?.length > 0? (
                    <div className='space-y-4'>
                        {currentUser.enrolledCourses.map((course)=> (
                            <div
                            key={course.id}
                            className='bg-slate-800 rounded-xl p-5 flex justify-between items-center'
                            >
                                <div>
                                    <h3 className='text-lg font-semibold'>{course.title}</h3>
                                    <p className='text-slate-400'>{course.progress} % completed</p>
                                </div>
                                <button className='bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600'>Continue</button>
                            </div>
                        ))}
                    </div>
                ):(
                    <p className='text-slate-400'>You havn't enrolled in any courses yet.</p>
                )}
            </div>
        </div>
    )
}

export default Dashboard;


//     return (
//         <div className="min-h-screen max-w-9xl w-full bg-slate-950 text-white p-6 lg:p-10">
//             {/* Courses */}

//             <div className="mt-12 bg-slate-900 rounded-3xl border border-slate-700 p-8">

//                 <h2 className="text-3xl font-bold mb-6">
//                     My Courses
//                 </h2>

//                 {currentUser?.enrolledCourses?.length > 0 ? (
//                     <div className="space-y-4">

//                         {currentUser.enrolledCourses.map((course) => (
//                             <div
//                                 key={course.id}
//                                 className="bg-slate-800 rounded-xl p-5 flex justify-between items-center"
//                             >
//                                 <div>
//                                     <h3 className="font-semibold text-lg">
//                                         {course.title}
//                                     </h3>

//                                     <p className="text-slate-400">
//                                         {course.progress}% Completed
//                                     </p>
//                                 </div>

//                                 <button className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600">
//                                     Continue
//                                 </button>
//                             </div>
//                         ))}

//                     </div>
//                 ) : (
//                     <p className="text-slate-400">
//                         You haven't enrolled in any courses yet.
//                     </p>
//                 )}

//             </div>

//         </div>
//     );
// };

// export default Dashboard;
