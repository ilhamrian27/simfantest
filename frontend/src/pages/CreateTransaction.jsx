import React, { useState, useEffect } from "react";
import axios from "axios";
import PaymentTable from "../components/PaymentTable"; 

const CreateTransaction = () => {
  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("BRIVA"); 
  const [loading, setLoading] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState(null);
  const [error, setError] = useState("");

  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/payment");
      setTransactions(res.data.data);
    } catch (err) {
      console.error("Error fetching transactions:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setCheckoutUrl(null);

    try {
      const res = await axios.post("http://localhost:5000/api/payment/pay", {
        customerName,
        amount: parseInt(amount),
        method,
      });

      if (res.data.success) {
        setCheckoutUrl(res.data.data.checkout_url);
        fetchTransactions(); 
      }
    } catch (err) {
      console.error("Frontend error:", err.response?.data || err.message);

      setError(
        err.response?.data?.error?.message ||   
        err.response?.data?.error ||            
        err.response?.data?.message ||          
        "Gagal membuat transaksi"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-gray-700">Create Payment</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 max-w-md mb-6"
      >
        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Customer Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Payment Method</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          >
            <option value="BRIVA">BRI Virtual Account</option>
            <option value="BNIVA">BNI Virtual Account</option>
            <option value="MANDIRIVA">Mandiri Virtual Account</option>
            <option value="QRIS">QRIS</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Processing..." : "Pay with Tripay"}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">{error}</div>
      )}

      {checkoutUrl && (
        <div className="mt-6 mb-6">
          <p className="mb-2 text-green-700 font-semibold">
            Payment created! Click below to complete:
          </p>
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Go to Tripay Checkout
          </a>
        </div>
      )}

      {}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Payment Transactions</h2>
        <PaymentTable transactions={transactions} />
      </div>
    </div>
  );
};

export default CreateTransaction;
