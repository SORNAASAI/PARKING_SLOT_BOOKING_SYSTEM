import axios from "axios";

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
