import {
    createBrowserRouter,
    createRoutesFromElements,
    Route
} from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import Home from '../pages/public/Home.jsx'
import About from '../pages/public/About.jsx'
import Courses from '../pages/public/Courses.jsx'
import CourseDetails from '../pages/public/CourseDetails.jsx'
import Login from '../pages/public/Login.jsx'
import Register from '../pages/public/Register.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import Dashboard from '../pages/dashboard/Dashboard.jsx'
import Profile from '../pages/dashboard/Profile.jsx'
import Settings from '../pages/dashboard/Settings.jsx'
import RoleBasedRoute from './RoleBasedRoute.jsx'
import AdminPanel from '../pages/dashboard/AdminPanel.jsx'
import NotFound from '../pages/public/NotFound.jsx'
import Contact from '../pages/public/Contact.jsx'
import ApplyCourse from '../pages/public/ApplyCourse.jsx'


const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            {/* Public Route  */}
            <Route path='/' element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path='about' element={<About />} />
                <Route path='contact' element={<Contact />} />
                <Route path='courses' element={<Courses />} />
                <Route path='courses/:id' element={<CourseDetails />} />
                <Route path='login' element={<Login />} />
                <Route path='register' element={<Register />} />
                <Route path='/courses/:id/apply' element={<ApplyCourse />} />
            </Route>

            {/* {Private} */}
            <Route element={<ProtectedRoute />}>
                <Route path='/dashboard' element={<DashboardLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path='profile' element={<Profile />} />
                    <Route path='settings' element={<Settings />} />
                </Route>

                {/* Admin */}
                <Route element={<RoleBasedRoute />}>
                    <Route path='/dashboard' element={<DashboardLayout />}>
                        <Route path='admin' element={<AdminPanel />} />
                    </Route>
                </Route>
            </Route>

            <Route path='*' element={<NotFound />} />
        </>
    ),
);

export default router;