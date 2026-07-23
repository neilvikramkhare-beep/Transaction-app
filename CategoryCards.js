import React from "react";

function CategoryCards({ transactions }) {
  const food = transactions
    .filter(t => t.category === "Food Delivery")
    .reduce((sum, t) => sum + t.amount, 0);

  const shopping = transactions
    .filter(t => t.category === "Shopping")
    .reduce((sum, t) => sum + t.amount, 0);

  const subscription = transactions
    .filter(t => t.category === "Subscription")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="cards">
      <div className="card food">
        <h3>Food Delivery</h3>
        <p>₹{food}</p>
      </div>

      <div className="card shopping">
        <h3>Shopping</h3>
        <p>₹{shopping}</p>
      </div>

      <div className="card sub">
        <h3>Subscriptions</h3>
        <p>₹{subscription}</p>
      </div>
    </div>
  );
}

export default CategoryCards;