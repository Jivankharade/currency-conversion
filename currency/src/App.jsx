import { useState } from "react";
import useCurrency from "./components/Currency";
import "./App.css";
import TextField from "@mui/material/TextField";
import { Drawer } from "@mui/material";
import { FiSend } from "react-icons/fi";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("INR");
  const [to, setTo] = useState("USD");

  const rates = useCurrency(from);

  const currencyList = Object.keys(rates);
  const result =
    rates[to] && amount > 0 ? (amount * rates[to]).toFixed(2) : "Loading...";

  return (
    <div className="container">
      <div className="box">
        <h1>All Currency Converter</h1>
        <TextField label="Enter Name" variant="outlined" />
        <Drawer variant="permanent" anchor="left"></Drawer>
        <FiSend
          className="mouse"
          onClick={() => {
            console.log("Button click");
          }}
        />

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value > 0 ? e.target.value : 0)}
        />

        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {currencyList.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setTo(from);
            setFrom(to);
          }}
        >
          ⇅
        </button>

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {currencyList.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>

        <h2>
          {amount} {from} = {result} {to}
        </h2>
      </div>
    </div>
  );
}

export default App;
