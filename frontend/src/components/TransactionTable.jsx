import React from "react";

const TransactionTable = ({ transactions }) => {
  return (
    <div className="overflow-x-auto">
        
      <table className="w-full text-sm text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 text-gray-700">
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Date</th>
            <th className="px-4 py-2 border">Customer</th>
            <th className="px-4 py-2 border">Amount</th>
            <th className="px-4 py-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map((trx) => (
              <tr key={trx.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{trx.id}</td>
                <td className="px-4 py-2 border">{trx.date}</td>
                <td className="px-4 py-2 border">{trx.customerName}</td>
                <td className="px-4 py-2 border">
                  Rp {trx.amount.toLocaleString("id-ID")}
                </td>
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
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
