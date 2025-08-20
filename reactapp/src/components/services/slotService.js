import axios from "axios";

const API_URL = "http://localhost:8080/api/slots";

export const getSlots = () => axios.get(API_URL);
export const createSlot = (slot) => axios.post(API_URL, slot);
export const updateSlot = (id, slot) => axios.put(`${API_URL}/${id}`, slot);
export const deleteSlot = (id) => axios.delete(`${API_URL}/${id}`);
