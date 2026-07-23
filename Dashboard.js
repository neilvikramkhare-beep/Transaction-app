import React from "react";
import CategoryCards from "./CategoryCards";
import FinanceReport from "./FinanceReport";

function Dashboard({ transactions }) {
  return (
    <>
      <CategoryCards transactions={transactions} />
      <FinanceReport transactions={transactions} />
    </>
  );
}

export default Dashboard;