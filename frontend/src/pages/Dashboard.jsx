import React, { useState } from "react";
import TransactionTable from "../components/TransactionTable";


const Dashboard = () => {
  const dummyTransactions = [
    { id: 1, date: "2025-09-10", customerName: "Ilham", amount: 150000, status: "success" },
    { id: 2, date: "2025-09-11", customerName: "Rina", amount: 200000, status: "pending" },
    { id: 3, date: "2025-09-12", customerName: "Budi", amount: 300000, status: "failed" },
    { id: 4, date: "2025-09-13", customerName: "Sari", amount: 250000, status: "success" },
    { id: 5, date: "2025-09-14", customerName: "Andi", amount: 400000, status: "success" },
    { id: 6, date: "2025-09-15", customerName: "Maya", amount: 500000, status: "pending" },
    { id: 7, date: "2025-09-16", customerName: "Agus", amount: 600000, status: "failed" },
    { id: 8, date: "2025-09-17", customerName: "Dewi", amount: 700000, status: "success" },
    { id: 9, date: "2025-09-18", customerName: "Rudi", amount: 800000, status: "pending" },
    { id: 10, date: "2025-09-19", customerName: "Lina", amount: 900000, status: "success" },
  ];

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTransactions = dummyTransactions.filter((trx) => {
    const matchName = trx.customerName
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "all" ? true : trx.status === statusFilter;
    return matchName && matchStatus;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Transaction Dashboard</h1>

      {}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by customer name..."
          className="border px-4 py-2 rounded w-full sm:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border px-4 py-2 rounded w-full sm:w-1/3"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="success">Success</option>
          <option value="failed">Failed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {}
      <TransactionTable transactions={filteredTransactions} />
    </div>
  );
};

export default Dashboard;
