/* without import axios from "axios";

const API_URL = "http://localhost:8080/api/notifications";

export const getNotifications = async (userId) => {
  return axios.get(`${API_URL}/user/${userId}`);
};

export const markAsRead = async (notificationId) => {
  return axios.put(`${API_URL}/${notificationId}/read`);
};

export const updateSettings = async (userId, settings) => {
  return axios.put(`http://localhost:8080/api/users/${userId}/notifications`, settings);
};
*/
// src/components/services/notificationService.js
import axios from "axios";
import { getUserToken } from "../../context/AuthContext"; // helper to get token from localStorage or AuthContext

const API_URL = "http://localhost:8080/api/notifications";

// helper to get Authorization header
const getAuthHeader = () => {
  const token = localStorage.getItem("token"); // or use your AuthContext user.token
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getNotifications = async (userId) => {
  return axios.get(`${API_URL}/user/${userId}`, { headers: getAuthHeader() });
};

export const markAsRead = async (notificationId) => {
  return axios.put(`${API_URL}/${notificationId}/read`, {}, { headers: getAuthHeader() });
};

export const updateSettings = async (userId, settings) => {
  return axios.put(
    `http://localhost:8080/api/users/${userId}/notifications`,
    settings,
    { headers: getAuthHeader() }
  );
};
