import { useState } from "react";
import "./App.css";

const rates = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.5,
};

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState(null);

  function convert() {
    const converted = (amount / rates[from]) * rates[to];
    setResult(converted.toFixed(2));
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-3">
          💱 Currency Converter
        </h1>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4 text-lg"
        />

        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        >
          {Object.keys(rates).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        >
          {Object.keys(rates).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <button
          onClick={convert}
          className="w-full bg-blue-600 text-white p-3 rounded-lg text-lg font-bold hover:bg-blue-700"
        >
          Convert
        </button>

        {result && (
          <p className="text-center text-2xl font-bold text-green-600 mt-4">
            {amount} {from} = {result} {to}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;