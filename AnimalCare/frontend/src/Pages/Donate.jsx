import React, { useState } from "react";
import "./Donate.css";

const Donate = () => {
  const [amount, setAmount] = useState("");
  const [frequency, setFrequency] = useState("one-time");

  const suggestedAmounts = [100, 500, 1000, 2500];

  const handleDonate = () => {
    if (!amount || isNaN(amount) || amount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }
    alert(`Thank you for your ${frequency} donation of ₹${amount}!`);
    setAmount("");
  };

  return (
    <div className="donate-container">
      <h1 className="donate-title">Make a Difference Today</h1>
      <p className="donate-subtitle">
        Your support helps us care for animals and provide them with food, shelter, and love.
      </p>

      <div className="donate-options">
        <h3>Select a Donation Amount</h3>
        <div className="button-group">
          {suggestedAmounts.map((value) => (
            <button
              key={value}
              className={`donate-button ${amount === value.toString() ? "active" : ""}`}
              onClick={() => setAmount(value.toString())}
            >
              ₹{value}
            </button>
          ))}
        </div>

        <input
          type="number"
          className="donate-input"
          placeholder="Enter custom amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="frequency-toggle">
          <label>
            <input
              type="radio"
              name="frequency"
              value="one-time"
              checked={frequency === "one-time"}
              onChange={(e) => setFrequency(e.target.value)}
            />
            One-Time
          </label>
          <label>
            <input
              type="radio"
              name="frequency"
              value="monthly"
              checked={frequency === "monthly"}
              onChange={(e) => setFrequency(e.target.value)}
            />
            Monthly
          </label>
        </div>

        <button className="donate-submit" onClick={handleDonate}>
          Donate Now
        </button>
      </div>
    </div>
  );
};

export default Donate;
