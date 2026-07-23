import React, { useState } from "react";

function AddTransaction({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food Delivery");
  const [amount, setAmount] = useState("");

  const submitHandler = e => {
    e.preventDefault();

    addTransaction({
      id: Date.now(),
      title,
      category,
      amount: Number(amount),
      date: new Date().toISOString().slice(0, 10)
    });

    setTitle("");
    setAmount("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <h2>Add Transaction</h2>

      <input
        placeholder="Transaction Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option>Food Delivery</option>
        <option>Shopping</option>
        <option>Subscription</option>
        <option>Finance</option>
      </select>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <button>Add</button>
    </form>
  );
}

export default AddTransaction;