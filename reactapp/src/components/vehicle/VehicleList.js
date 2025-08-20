import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext"; // adjust path

const VehicleList = () => {
  const { user } = useAuth();
  const userId = user?.id;
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    if (!userId) return;

    const fetchVehicles = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/vehicles/user/${userId}`
        );
        setVehicles(response.data);
      } catch (err) {
        console.error("❌ Error fetching vehicles:", err);
      }
    };

    fetchVehicles();
  }, [userId]);

  return (
    <div>
      <h2>My Vehicles</h2>
      {vehicles.length === 0 ? (
        <p>No vehicles found.</p>
      ) : (
        <ul>
          {vehicles.map((v) => (
            <li key={v.id}>
              {v.licensePlate} – {v.vehicleType} ({v.color})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default VehicleList;
