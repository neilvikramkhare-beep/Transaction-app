import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";

import data from "./data/transactions";

import "./App.css";

function App() {
  const [transactions, setTransactions] =
    useState(data);

  const addTransaction = item => {
    setTransactions([item, ...transactions]);
  };

  return (
    <div>
      <Navbar />

      <div className="container">
        <Dashboard transactions={transactions} />

        <AddTransaction
          addTransaction={addTransaction}
        />

        <TransactionList
          transactions={transactions}
        />
      </div>
    </div>
  );
}

export default App;