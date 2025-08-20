import React, { useState } from "react";
import axios from "axios";

const Checkout = ({ bookingId, onPaymentSuccess }) => {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CREDIT_CARD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        `http://localhost:8080/api/payments/booking/${bookingId}`,
        { amount, paymentMethod }
      );
      onPaymentSuccess(response.data); // pass to parent (PaymentStatus)
    } catch (err) {
      setError(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>

      <label className="block mb-2">Amount</label>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      <label className="block mb-2">Payment Method</label>
      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="CREDIT_CARD">Credit Card</option>
        <option value="DEBIT_CARD">Debit Card</option>
        <option value="PAYPAL">PayPal</option>
        <option value="STRIPE">Stripe</option>
        <option value="APPLE_PAY">Apple Pay</option>
        <option value="GOOGLE_PAY">Google Pay</option>
        <option value="CASH">Cash</option>
      </select>

      {error && <p className="text-red-500">{error}</p>}

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Checkout;
