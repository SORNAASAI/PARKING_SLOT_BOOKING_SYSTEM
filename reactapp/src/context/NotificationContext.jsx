/*import React, { createContext, useContext, useState, useEffect } from "react";
import { getNotifications, markAsRead } from "../components/services/notificationService";

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children, userId }) => {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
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
    if (userId) fetchNotifications();
  }, [userId]);

  return (
    <NotificationContext.Provider
      value={{ notifications, fetchNotifications, markNotificationAsRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
};*/
import React, { createContext, useContext, useState, useEffect } from "react";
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
};
