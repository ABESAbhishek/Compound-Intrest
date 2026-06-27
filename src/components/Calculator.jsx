import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [frequency, setFrequency] = useState("1");

  const [amount, setAmount] = useState(null);
  const [interest, setInterest] = useState(null);

  const calculateInterest = () => {
    const P = Number(principal);
    const R = Number(rate);
    const T = Number(time);
    const N = Number(frequency);

    if (P <= 0 || R <= 0 || T <= 0) {
      alert("Please enter valid values");
      return;
    }

    const A = P * Math.pow(1 + R / (100 * N), N * T);
    const CI = A - P;

    setAmount(A.toFixed(2));
    setInterest(CI.toFixed(2));
  };

  const resetCalculator = () => {
    setPrincipal("");
    setRate("");
    setTime("");
    setFrequency("1");
    setAmount(null);
    setInterest(null);
  };

  return (
    <div className="container">
      <h1>Compound Interest Calculator</h1>

      <input
        type="number"
        placeholder="Principal Amount"
        value={principal}
        onChange={(e) => setPrincipal(e.target.value)}
      />

      <input
        type="number"
        placeholder="Annual Interest Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />

      <input
        type="number"
        placeholder="Time (Years)"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <select
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
      >
        <option value="1">Yearly</option>
        <option value="2">Half-Yearly</option>
        <option value="4">Quarterly</option>
        <option value="12">Monthly</option>
      </select>

      <div className="buttons">
        <button onClick={calculateInterest}>Calculate</button>
        <button onClick={resetCalculator}>Reset</button>
      </div>

      {amount && (
        <div className="result">
          <h2>Results</h2>

          <p>
            <strong>Total Amount:</strong> ₹{amount}
          </p>

          <p>
            <strong>Compound Interest:</strong> ₹{interest}
          </p>
        </div>
      )}
    </div>
  );
}

export default Calculator;