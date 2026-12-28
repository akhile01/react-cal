import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const calculate = (a, b, op) => {
    switch (op) {
      case "+":
        return a + b;
      case "−":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b === 0 ? "Error" : a / b;
      default:
        return b;
    }
  };

  const handleClick = (value) => {
    if (value === "AC") {
      setDisplay("0");
      setPrevious(null);
      setOperator(null);
      setNewNumber(false);
      return;
    }

    if (value === "⌫") {
      if (display === "Error") {
        setDisplay("0");
      } else {
        setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
      }
      return;
    }

    if (value === "%") {
      setDisplay(String(Number(display) / 100));
      return;
    }

    if (value === "+/−") {
      setDisplay(String(-Number(display)));
      return;
    }

    if (!isNaN(value) || value === ".") {
      if (display === "Error") {
        setDisplay(value === "." ? "0." : value);
        setNewNumber(false);
        return;
      }

      if (value === "." && !newNumber && display.includes(".")) {
        return;
      }

      if (newNumber) {
        setDisplay(value === "." ? "0." : value);
        setNewNumber(false);
      } else {
        setDisplay(
          display === "0" && value !== "."
            ? value
            : display + value
        );
      }
      return;
    }

    if (["+", "−", "×", "÷"].includes(value)) {
      if (display === "Error") return;

      if (operator !== null && !newNumber) {
        const result = calculate(previous, Number(display), operator);

        if (result === "Error") {
          setDisplay("Error");
          setPrevious(null);
          setOperator(null);
          return;
        }

        setDisplay(String(result));
        setPrevious(result);
      } else {
        setPrevious(Number(display));
      }

      setOperator(value);
      setNewNumber(true);
      return;
    }

    if (value === "=" && operator !== null && !newNumber) {
      const result = calculate(previous, Number(display), operator);

      setDisplay(String(result));
      setPrevious(null);
      setOperator(null);
      setNewNumber(true);
    }
  };

  const buttons = [
    "AC", "+/−", "%", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "−",
    "1", "2", "3", "+",
    "⌫", "0", ".", "="
  ];

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <h1>🧮 React Calculator</h1>
        <p className="subtitle">Phone Style Calculator</p>

        <div className="display">{display}</div>

        <div className="calculator-buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              className={
                btn === "="
                  ? "equal"
                  : ["+", "−", "×", "÷"].includes(btn)
                  ? "operator"
                  : ["AC", "+/−", "%", "⌫"].includes(btn)
                  ? "special"
                  : "number"
              }
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;