import React, { useEffect, useState } from "react";
import axios from "axios";

const BookingHistory = ({ userId }) => {   // ✅ get userId from props
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get(`/bookings/user/${userId}`)   // ✅ backend endpoint should accept userId
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  return (
    <div className="card">
      <h3>Booking History</h3>
      <table>
        <thead>
          <tr>
            <th>Slot</th>
            <th>Start</th>
            <th>End</th>
            <th>Cost</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.bookingId}>
              <td>{b.parkingSlot?.slotNumber}</td>
              <td>{new Date(b.startTime).toLocaleString()}</td>
              <td>{new Date(b.endTime).toLocaleString()}</td>
              <td>₹{b.totalCost}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingHistory;
