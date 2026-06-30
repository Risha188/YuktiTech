import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [users,setUsers] = useState(() => {
    try {
      const data = localStorage.getItem("users");
      return data ? JSON.parse(data) : [];
    } catch(err) {
      return [];
    }
  });

  const [currentUser,setCurrentUser] = useState(() => {
    try {
      const data = localStorage.getItem("currentUser");
      return data ? JSON.parse(data) : [];
    } catch(err) {
      return [];
    }
  });

  const [isAuthenticated,setIsAuthenticated] = useState(() => {
    if(localStorage.getItem("currentUser")) {
      return true;
    } else {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem("users",JSON.stringify(users));
  },[users]);

  const register = (userData) => {
    setUsers((prev) => [...prev,userData]);
  };

  const login = (email,password) => {
    const foundUser = users.find((user) => user.email === email && user.password === password);

    if(foundUser) {
      setCurrentUser(foundUser);
      setIsAuthenticated(true);

      localStorage.setItem("currentUser",JSON.stringify(foundUser));
      return true;
    }
    return false;
  }

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("currentUser");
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
      }}
    >
      {children}
    </AuthContext.Provider>
  )
};

export const UserAuth = () => useContext(AuthContext);



