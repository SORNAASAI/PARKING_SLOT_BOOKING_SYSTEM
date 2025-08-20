import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

const VehicleList = ({ userId }) => {   // ✅ added userId as prop
  const [vehicles, setVehicles] = useState([]);

  const fetchVehicles = useCallback(async () => {
    try {
      const response = await axios.get(`/api/vehicles/user/${userId}`); // ✅ correct API
      setVehicles(response.data);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    }
  }, [userId]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  return (
    <div>
      <h2>My Vehicles</h2>
      {vehicles.length === 0 ? (
        <p>No vehicles found.</p>
      ) : (
        <ul>
          {vehicles.map((vehicle) => (
            <li key={vehicle.vehicleId}>
              {vehicle.make} {vehicle.model} - {vehicle.licensePlate}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default VehicleList;
