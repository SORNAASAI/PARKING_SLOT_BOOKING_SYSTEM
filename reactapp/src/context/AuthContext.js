/*import React, { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password, navigate) => {  // <-- pass navigate
    try {
      const res = await axios.post("/api/auth/login", { email, password });
      const token = res.data.token;

      const payload = JSON.parse(atob(token.split(".")[1]));
      const loggedInUser = {
        username: payload.sub,
        role: payload.role,
      };

      setUser(loggedInUser);
      localStorage.setItem("token", token);

      // Use navigate instead of window.location.href
      switch (loggedInUser.role) {
        case "ROLE_ADMIN":
          navigate("/admin");
          break;
        case "ROLE_FACILITY_MANAGER":
          navigate("/manager");
          break;
        case "ROLE_USER":
          navigate("/user");
          break;
        default:
          navigate("/");
      }

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};*/
/*import React, { createContext, useState, useContext } from "react";
import axios from "axios";

// Create AuthContext
export const AuthContext = createContext();

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password, navigate) => {
    try {
      const res = await axios.post("/api/auth/login", { email, password });
      const token = res.data.token;

      const payload = JSON.parse(atob(token.split(".")[1]));
      const loggedInUser = {
        username: payload.sub,
        role: payload.role,
      };

      setUser(loggedInUser);
      localStorage.setItem("token", token);

      // Navigate based on role
      switch (loggedInUser.role) {
        case "ADMIN":
          navigate("/admin");
          break;
        case "FACILITY_MANAGER":
          navigate("/manager");
          break;
        case "USER":
          navigate("/user");
          break;
        default:
          navigate("/");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for consuming AuthContext
export const useAuth = () => useContext(AuthContext);

*/
/*import React, { createContext, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = jwtDecode(token);
      return { username: payload.sub, role: payload.role };
    }
    return null;
  });

  const login = async (email, password) => {
    try {
      const res = await axios.post("/api/auth/login", { email, password });
      const token = res.data.token;

      localStorage.setItem("token", token);
      const payload = jwtDecode(token);
      const loggedInUser = { username: payload.sub, role: payload.role };
      setUser(loggedInUser);

      switch (loggedInUser.role) {
        case "ADMIN":
          navigate("/admin/dashboard");
          break;
        case "FACILITY_MANAGER":
          navigate("/manager/panel");
          break;
        case "USER":
          navigate("/user/profile");
          break;
        default:
          navigate("/");
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

*/
// src/context/AuthContext.js
/*import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};*/
// src/context/AuthContext.jsx
/*perfectimport { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Load user from localStorage if exists
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
*/
 import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Whenever we set user, normalize id (some APIs return "id", some "userId")
  const login = (userData) => {
    const normalizedUser = {
      ...userData, 
      id: userData.id || userData.userId, // ✅ ensures we always have user.id
      username: userData.username,
      email: userData.email,
      // keep other fields if needed
    };

    setUser(normalizedUser);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, setUser: login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

