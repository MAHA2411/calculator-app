import React, { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const handleAddition = () => setResult(Number(num1) + Number(num2));
  const handleSubtraction = () => setResult(Number(num1) - Number(num2));
  const handleMultiplication = () => setResult(Number(num1) * Number(num2));
  const handleDivision = () =>
    num2 !== "0" && num2 !== "" ? setResult(Number(num1) / Number(num2)) : setResult("Cannot divide by 0");

  return (
    <div className="App">
      <h1>🧮 Simple React Calculator</h1>
      <div className="calc-box">
        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <div className="buttons">
          <button onClick={handleAddition}>➕ Add</button>
          <button onClick={handleSubtraction}>➖ Subtract</button>
          <button onClick={handleMultiplication}>✖️ Multiply</button>
          <button onClick={handleDivision}>➗ Divide</button>
        </div>
        <h2>Result: {result}</h2>
      </div>
    </div>
  );
}

export default App;
