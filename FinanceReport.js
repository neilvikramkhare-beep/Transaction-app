import React from "react";

function FinanceReport({ transactions }) {
  const total = transactions.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const avg = total / transactions.length;

  return (
    <div className="report">
      <h2>Finance Report</h2>

      <h3>Total Transactions</h3>
      <p>₹{total}</p>

      <h3>Average Transaction</h3>
      <p>₹{avg.toFixed(2)}</p>
    </div>
  );
}

export default FinanceReport;