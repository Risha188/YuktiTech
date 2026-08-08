import {createContext,useContext,useState} from "react";
import coursesinfo from '../data/courses.js'

// create context 
const CourseContext = createContext()

// provide context 
export const CourseProvider = ({children}) => {
  const [courses] = useState(coursesinfo);
  const [search,setSearch] = useState("");
  const filteredCourses = courses.filter((course) => {
    const match = course.title.toLowerCase().includes(search.toLowerCase());
    return match;
  })

  return (
    <CourseContext.Provider
      value={{courses,filteredCourses,search,setSearch}}
    >
      {children}
    </CourseContext.Provider>
  )
};

export const useCourse = () => {
  return useContext(CourseContext);
};