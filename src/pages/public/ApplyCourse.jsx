import {useState} from 'react';
import {useNavigate,useParams} from 'react-router-dom'
import {UserAuth} from '../../context/AuthContext';
import {useCourse} from '../../context/CourseContext';

const ApplyCourse = () => {
    const {id} = useParams();
    const {courses} = useCourse();
    const course = courses.find((c) => c.id === Number(id));
    const navigate = useNavigate();
    const [formData,setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        qualification: "",
        experience: "",
        address: "",
        message: ""
    })

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Application submitted successfully!");
        navigate("/courses");
    }
    return (
        <section className='min-h-screen bg-slate-900 py-14'>
            <div className='container mx-auto px-6 max-w-3xl'>
                <div className='rounded-2xl bg-white p-8 shadow-xl'>
                    <h1 className='text-center font-bold text-4xl text-slate-800'>Apply for {course?.title}</h1>
                    <p className='mt-3 text-slate-600 text-center'>Complete the form below to enroll in this course.</p>

                    <form onSubmit={handleSubmit} className='space-y-6 mt-10'>
                        <div>
                            <label className='mb-2 block font-medium text-slate-700'>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder='Enter your full name'
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600'
                            />
                        </div>
                        <div className='grid gap-6 md:grid-cols-2'>
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder='example@email.com'
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600'
                                />
                            </div>
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder='+91 xxxxx xxxxx'
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600'
                                />
                            </div>
                        </div>
                        <div className='grid gap-6 md:grid-cols-2'>
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>Highest Qualification</label>
                                <input
                                    type="text"
                                    name="qualification"
                                    placeholder='B.Tech / BCA / MCA'
                                    required
                                    value={formData.qualification}
                                    onChange={handleChange}
                                    className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600'
                                />
                            </div>
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>Experience</label>
                                <select
                                    name="experience"
                                    required
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600'
                                >
                                    <option value="">Select</option>
                                    <option>Freshers</option>
                                    <option>0-1 Years</option>
                                    <option>1-2 Years</option>
                                    <option>2-3 Years</option>
                                    <option>3+ Years</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className='mb-2 block font-medium text-slate-700'>Address</label>
                            <textarea
                                rows="3"
                                name='address'
                                placeholder='Enter your address'
                                value={formData.address}
                                onChange={handleChange}
                                className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 resize-none'
                            />
                        </div>
                        <div>
                            <label className='mb-2 block font-medium text-slate-700'>Why do you want to join this course</label>
                            <textarea
                                rows="3"
                                name='message'
                                placeholder='Tell us why you want to enroll'
                                value={formData.message}
                                onChange={handleChange}
                                className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 resize-none'
                            />
                        </div>
                        <div className='flex gap-4 pt-2'>
                            <button
                                type='submit'
                                className='flex-1 rounded-lg bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 cursor-pointer'>Submit Application</button>
                            <button
                                type='button'
                                onClick={() => navigate(`/courses/${course.id}`)}
                                className='flex-1 rounded-lg bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 cursor-pointer'
                            >Cancel</button>
                        </div>
                    </form>
                </div>
            </div >
        </section >
    )
}

export default ApplyCourse
