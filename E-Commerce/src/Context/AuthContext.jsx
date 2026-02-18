import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("session"));
    if (session && Date.now() < session.expiry) {
      setUser(session.user);
    } else {
      localStorage.removeItem("session");
    }
  }, []);

  const register = (name, email, password) => {
    const userData = { name, email, password };
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/login");
  };

  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) return false;

    if (
      email === storedUser.email &&
      password === storedUser.password
    ) {
      const session = {
        user: storedUser,
        expiry: Date.now() + 10 * 60 * 1000,
      };

      localStorage.setItem("session", JSON.stringify(session));
      setUser(storedUser);
      return true;
    }

    return false;
  };


  const logout = () => {
    localStorage.removeItem("session");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
