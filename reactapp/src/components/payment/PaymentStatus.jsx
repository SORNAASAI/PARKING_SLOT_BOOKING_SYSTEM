import React, { useEffect, useState } from "react";
import axios from "axios";

const PaymentStatus = ({ bookingId }) => {
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!bookingId) return; // Do nothing if bookingId not available

    let intervalId;

    const fetchPayment = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8080/api/payments");
        console.log("Payments fetched:", response.data); // Debug

        // Try both possible structures
        const bookingPayment =
          response.data.find(
            (p) =>
              p.booking?.bookingId === bookingId || p.bookingId === bookingId
          ) || null;

        if (!bookingPayment) {
          setError("No payment found for this booking yet.");
        } else {
          setPayment(bookingPayment);
          setError(""); // Clear previous errors
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load payment status");
      } finally {
        setLoading(false);
      }
    };

    fetchPayment();

    // Poll every 5 seconds
    intervalId = setInterval(fetchPayment, 5000);

    return () => clearInterval(intervalId); // Cleanup
  }, [bookingId]);

  if (!bookingId) return <p>Waiting for booking to complete...</p>;
  if (loading) return <p>Loading payment status...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!payment) return <p>No payment found for this booking yet.</p>;

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-100 shadow-md rounded-2xl mt-4">
      <h2 className="text-xl font-bold mb-4">Payment Status</h2>
      <p><strong>Amount:</strong> ₹{payment.amount}</p>
      <p><strong>Method:</strong> {payment.paymentMethod || "N/A"}</p>
      <p>
        <strong>Status:</strong>
        <span
          className={`ml-2 font-semibold ${
            payment.status === "COMPLETED"
              ? "text-green-600"
              : payment.status === "FAILED"
              ? "text-red-600"
              : payment.status === "REFUNDED"
              ? "text-yellow-600"
              : "text-gray-600"
          }`}
        >
          {payment.status}
        </span>
      </p>
      <p><strong>Transaction ID:</strong> {payment.transactionId || "N/A"}</p>
    </div>
  );
};

export default PaymentStatus;
