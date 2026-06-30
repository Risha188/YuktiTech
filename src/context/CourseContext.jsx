import {createContext,use,useContext,useState} from "react";
import coursesinfo from '../data/courses.js'

// create context 
const CourseContext = createContext()

// provide context 
export const CourseProvider = ({children}) => {
  const [courses,setCourses] = useState(coursesinfo);
  return (
    <CourseContext.Provider
      value={{courses,setCourses}}
    >
      {children}
    </CourseContext.Provider>
  )
};

export const UseContext = () => {
  return useContext(CourseContext);
};