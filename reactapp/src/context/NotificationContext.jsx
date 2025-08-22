
/*import React, { createContext, useContext, useState, useEffect } from "react";
import { getNotifications, markAsRead } from "../components/services/notificationService";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext();  // ✅ define first

// ✅ then export the hook
export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    if (!userId) return;
    try {
      const res = await getNotifications(userId);
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  const markNotificationAsRead = async (id) => {
    try {
      await markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [userId]);

  return (
    <NotificationContext.Provider
      value={{ notifications, fetchNotifications, markNotificationAsRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
};*/
// src/context/NotificationContext.jsx
// src/context/NotificationContext.jsx
/* without import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import axios from "axios";

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [notifications, setNotifications] = useState([]);

  // helper to get Authorization header
  const getAuthHeader = () => {
    const token = localStorage.getItem("token"); // your JWT token
    console.log("JWT token:", token); // ✅ log token
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchNotifications = async () => {
    console.log("Fetching notifications for user:", user);
    if (!userId) return;
    try {
      const res = await axios.get(
        `http://localhost:8080/api/notifications/user/${userId}`,
        { headers: getAuthHeader() }
      );
      console.log("Notifications response:", res.data); // ✅ log response
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err.response || err);
    }
  };

  const markNotificationAsRead = async (id) => {
    console.log("Marking notification as read:", id);
    try {
      const res = await axios.put(
        `http://localhost:8080/api/notifications/${id}/read`,
        {}, // required empty body for PUT
        { headers: getAuthHeader() }
      );
      console.log("Mark as read response:", res.data); // ✅ log response
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Error marking notification as read:", err.response || err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [userId]);

  return (
    <NotificationContext.Provider
      value={{ notifications, fetchNotifications, markNotificationAsRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
*/
import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import axios from "axios";

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [notifications, setNotifications] = useState([]);

  // ✅ Correct Authorization header from user.token
  const getAuthHeader = () => {
    const token = user?.token; // 🔑 get token from user
    console.log("JWT token:", token); // ✅ debug
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchNotifications = async () => {
    console.log("Fetching notifications for user:", userId);
    if (!userId) return;
    try {
      const res = await axios.get(
        `http://localhost:8080/api/notifications/user/${userId}`,
        { headers: getAuthHeader() }
      );
      console.log("Notifications fetched:", res.data); // ✅ debug
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err.response || err);
    }
  };

  const markNotificationAsRead = async (id) => {
    console.log("Marking notification as read:", id);
    try {
      const res = await axios.put(
        `http://localhost:8080/api/notifications/${id}/read`,
        {}, // PUT body
        { headers: getAuthHeader() }
      );
      console.log("Marked as read:", res.data); // ✅ debug
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Error marking notification as read:", err.response || err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [userId, user?.token]); // ✅ re-fetch if token changes

  return (
    <NotificationContext.Provider
      value={{ notifications, fetchNotifications, markNotificationAsRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
