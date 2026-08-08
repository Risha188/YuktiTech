import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [users,setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  const [currentUser,setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
  });

  const [isAuthenticated,setIsAuthenticated] = useState(() => {
    return !!JSON.parse(localStorage.getItem("currentUser"));
  });

  useEffect(() => {
    const adminExists = users.some((user) => user.role === "admin");

    if(!adminExists) {
      const admin = {
        name: "Admin",
        email: "admin@yuktitech.com",
        password: "admin123",
        role: "admin",
        enrolledCourses: [],
      };

      const updatedUsers = [...users,admin];
      setUsers(updatedUsers);
      localStorage.setItem("users",JSON.stringify(updatedUsers));
    }
  },[]);

  const register = (userData) => {
    const existingUser = users.find(
      (user) => user.email === userData.email
    );

    if(existingUser) {
      return "User already exists";
    }

    const newUser = {
      ...userData,
      enrolledCourses: [],
    };

    const updatedUsers = [...users,newUser];

    setUsers(updatedUsers);
    setCurrentUser(newUser);
    setIsAuthenticated(true);

    localStorage.setItem("users",JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser",JSON.stringify(newUser));

    return "Registration Successful";
  };

  const login = (email,password) => {
    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if(!user) return null;

    setCurrentUser(user);
    setIsAuthenticated(true);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    return user;
  };

  const enrollCourse = (course) => {
    if(
      currentUser.enrolledCourses.some(
        (c) => c.id === course.id
      )
    ) {
      alert("You have already enrolled in this course.");
      return;
    }

    const updatedUser = {
      ...currentUser,
      enrolledCourses: [
        ...currentUser.enrolledCourses,
        course,
      ],
    };

    const updatedUsers = users.map((user) =>
      user.email === updatedUser.email
        ? updatedUser
        : user
    );

    setCurrentUser(updatedUser);
    setUsers(updatedUsers);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );
    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        isAuthenticated,
        register,
        login,
        logout,
        enrollCourse,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const UserAuth = () => useContext(AuthContext);