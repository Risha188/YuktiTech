import {
    FaUserCircle,
    FaEnvelope,
    FaUserGraduate,
    FaShieldAlt
} from 'react-icons/fa'
import {UserAuth} from '../../context/AuthContext.jsx'
import {NavLink} from 'react-router-dom'


const Profile = () => {
    const {currentUser} = UserAuth();

    if(!currentUser) {
        return (
            <setion>
                <div>
                    <FaUserCircle />
                    <h3>No User Found</h3>
                    <p>Please Login to View Profile.</p>
                </div>
            </setion>
        )
    }

    return (
        <div className='min-h-screen bg-slate-950 text-white p-6 lg:p-14'>
            <h2 className='text-4xl font-bold mb-20'>
                My
                <span className='text-cyan-400'> Profile</span>
            </h2>
            <div className='max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden'>
                <div className='bg-linear-to-r from-cyan-600 to-indigo-700 h-30'></div>
                <div className='px-10 pb-10'>
                    <div className='-mt-10 flex justify-center'>
                        <div className='w-32 h-32 flex justify-center items-center rounded-full bg-slate-900 border-4 border-slate-950 text-6xl text-cyan-400'>
                            <FaUserCircle />
                        </div>
                    </div>
                    <div className='text-center mt-6'>
                        <h3 className='text-3xl font-bold'>{currentUser?.name}</h3>
                        <p className='text-slate-400 text-lg mt-2'>{currentUser.role}</p>
                    </div>
                    
                    <div className='grid md:grid-cols-2 gap-8 mt-16'>
                        <div className='bg-slate-800 rounded-2xl p-6'>
                            <div className='flex items-center gap-4 mb-4'>
                                <FaEnvelope className='text-cyan-400 text-xl' />
                                <h3 className='text-xl font-bold'>Email</h3>
                            </div>
                            <p className='text-slate-300 font-semibold'>{currentUser?.email}</p>
                        </div>
                        <div className='bg-slate-800 rounded-2xl p-6'>
                            <div className='flex items-center gap-4 mb-4'>
                                <FaEnvelope className='text-cyan-400 text-xl' />
                                <h3 className='text-xl font-bold'>Role</h3>
                            </div>
                            <p className='text-slate-300 font-semibold'>{currentUser.role}</p>
                        </div>
                        <div className='bg-slate-800 rounded-2xl p-6'>
                            <div className='flex items-center gap-4 mb-4'>
                                <FaEnvelope className='text-cyan-400 text-xl' />
                                <h3 className='text-xl font-bold'>Account Status</h3>
                            </div>
                            <p className='text-green-400 font-semibold'>Active</p>
                        </div>
                        <div className='bg-slate-800 rounded-2xl p-6'>
                            <div className='flex items-center gap-4 mb-4'>
                                <FaEnvelope className='text-cyan-400 text-xl' />
                                <h3 className='text-xl font-bold'>Username</h3>
                            </div>
                            <p className='text-slate-300 font-semibold'>{currentUser?.name}</p>
                        </div>
                    </div>
                    
                    <NavLink
                    to="/dashboard/settings"
                    className="flex justify-center w-full mt-16 bg-linear-to-r from-cyan-500 to-indigo-600 text-lg font-semibold py-4 rounded-xl hover:from-cyan-700 hover:to-indigo-800 transition" 
                    >
                        Edit Profile
                    </NavLink>
                </div>
            </div>
        </div>
    )
}

export default Profile;