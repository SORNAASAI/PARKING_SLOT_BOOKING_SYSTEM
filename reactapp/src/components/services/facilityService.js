// src/services/facilityService.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/facility";
const API_BASE = "http://localhost:8080/api";

// 🔹 Facility APIs (Open-access, no token required)

// Create Facility
export const createFacility = (facility) =>
  axios.post(`${API_URL}/create`, facility);

// Get All Facilities
export const getAllFacilities = () =>
  axios.get(API_URL);

// Get Facility by ID
export const getFacilityById = (id) =>
  axios.get(`${API_URL}/${id}`);

// Update Facility
export const updateFacility = (id, facility) =>
  axios.put(`${API_URL}/update/${id}`, facility);

// Delete Facility
export const deleteFacility = (id) =>
  axios.delete(`${API_URL}/delete/${id}`);

// Get Facilities for any manager (or all facilities)
export const getFacilitiesForManager = () =>
  axios.get(`${API_BASE}/facility-manager/facilities`);
