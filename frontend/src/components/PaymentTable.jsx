import React from "react";

const PaymentTable = ({ transactions }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Customer</th>
            <th className="px-4 py-2 border">Amount</th>
            <th className="px-4 py-2 border">Method</th>
            <th className="px-4 py-2 border">Status</th>
            <th className="px-4 py-2 border">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4">
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((trx) => (
              <tr key={trx.id}>
                <td className="px-4 py-2 border">{trx.id}</td>
                <td className="px-4 py-2 border">{trx.customerName}</td>
                <td className="px-4 py-2 border">{trx.amount}</td>
                <td className="px-4 py-2 border">{trx.method}</td>
                <td className="px-4 py-2 border">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      trx.status === "success"
                        ? "bg-green-500"
                        : trx.status === "failed"
                        ? "bg-red-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {trx.status}
                  </span>
                </td>
                <td className="px-4 py-2 border">
                  {new Date(trx.date || trx.createdAt).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentTable;
