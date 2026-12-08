# Ex04 Simple Calculator - React Project
## Date:08-12-26
## Name : Kabilan S
## Reg No : 212225230119

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
### APP.js
```
import React from "react";
import Calculator from "./calculator";

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;
```
### calculator.jsx

```

import React, { useState } from "react";
import "./calculator.css";

// Expression calculator using BODMAS
function evaluateExpression(expression) {
    const tokens = expression.match(/\d*\.?\d+|[+\-*/%()]/g);

    if (!tokens || tokens.join("") !== expression.replace(/\s/g, "")) {
        throw new Error("Invalid expression");
    }

    let position = 0;

    function parseExpression() {
        let value = parseTerm();

        while (tokens[position] === "+" || tokens[position] === "-") {
            const operator = tokens[position++];
            const next = parseTerm();
            value = operator === "+" ? value + next : value - next;
        }

        return value;
    }

    function parseTerm() {
        let value = parseFactor();

        while (["*", "/", "%"].includes(tokens[position])) {
            const operator = tokens[position++];
            const next = parseFactor();

            if ((operator === "/" || operator === "%") && next === 0) {
                throw new Error("Cannot divide by zero");
            }

            if (operator === "*") value *= next;
            if (operator === "/") value /= next;
            if (operator === "%") value %= next;
        }

        return value;
    }

    function parseFactor() {
        if (tokens[position] === "+") {
            position++;
            return parseFactor();
        }

        if (tokens[position] === "-") {
            position++;
            return -parseFactor();
        }

        if (tokens[position] === "(") {
            position++;
            const value = parseExpression();

            if (tokens[position] !== ")") {
                throw new Error("Missing closing bracket");
            }

            position++;
            return value;
        }

        const number = Number(tokens[position]);

        if (tokens[position] === undefined || !Number.isFinite(number)) {
            throw new Error("Invalid number");
        }

        position++;
        return number;
    }

    const result = parseExpression();

    if (position !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Invalid expression");
    }

    return Number(result.toPrecision(12));


function Calculator() {
    const [expression, setExpression] = useState("");
    const [result, setResult] = useState("0");
    const [error, setError] = useState("");

    const buttons = [
        "C", "DEL", "(", ")",
        "7", "8", "9", "/",
        "4", "5", "6", "*",
        "1", "2", "3", "-",
        "%", "0", ".", "+",
        "="
    ];

    const handleClick = (value) => {
        setError("");

        if (value === "C") {
            setExpression("");
            setResult("0");
            return;
        }

        if (value === "DEL") {
            setExpression((prev) => prev.slice(0, -1));
            return;
        }

        if (value === "=") {
            try {
                const answer = evaluateExpression(expression);
                setResult(String(answer));
                setExpression(String(answer));
            } catch {
                setError("Invalid Expression");
                setResult("Error");
            }
            return;
        }

        setExpression((prev) => prev + value);
    };

    return (
        <div className="calculator-container">
            <div className="calculator">
                <h2>SMART CALCULATOR</h2>

                <div className="display">
                    <div className="expression">
                        {expression || "0"}
                    </div>
                    <div className="result">
                        {error || result}
                    </div>
                </div>

                <div className="buttons">
                    {buttons.map((button) => (
                        <button
                            key={button}
                            onClick={() => handleClick(button)}
                            className={
                                button === "="
                                    ? "equal"
                                    : ["+", "-", "*", "/", "%"].includes(button)
                                        ? "operator"
                                        : ["C", "DEL"].includes(button)
                                            ? "special"
                                            : ["(", ")"].includes(button)
                                                ? "bracket"
                                                : ""
                            }
                        >
                            {button === "*" ? "×" :
                                button === "/" ? "÷" : button}
                        </button>
                    ))}
                </div>

                <p className="calculator-footer">
                    React JS • Smart Expression Calculator
                </p>
            </div>
        </div>
    );
}

export default Calculator;
```
### calculator.css

```
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
}

.calculator-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #141e30, #243b55);
    padding: 20px;
}

.calculator {
    width: 360px;
    padding: 25px;
    border-radius: 22px;
    background: #202b3c;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}

.calculator h2 {
    text-align: center;
    color: white;
    letter-spacing: 2px;
    font-size: 20px;
    margin-bottom: 22px;
}

.display {
    min-height: 110px;
    background: #111927;
    color: white;
    border-radius: 12px;
    margin-bottom: 20px;
    padding: 15px;
    overflow-wrap: anywhere;
    text-align: right;
}

.expression {
    color: #aab8ca;
    font-size: 20px;
    min-height: 30px;
}

.result {
    color: #36d6a0;
    font-size: 30px;
    font-weight: bold;
    min-height: 38px;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.buttons button {
    height: 58px;
    border: none;
    border-radius: 12px;
    background: #34445c;
    color: white;
    font-size: 21px;
    cursor: pointer;
    transition: 0.2s;
}

.buttons button:hover {
    background: #506681;
    transform: translateY(-2px);
}

.buttons .special {
    background: #d35454;
}

.buttons .operator {
    background: #287eaa;
}

.buttons .bracket {
    background: #6553a5;
}

.buttons .equal {
    grid-column: span 4;
    background: #17a879;
    font-size: 25px;
}

.calculator-footer {
    color: #8795a9;
    text-align: center;
    font-size: 11px;
    margin-top: 20px;
}

@media (max-width: 400px) {
    .calculator {
        width: 100%;
        padding: 18px;
    }
}
```


## OUTPUT
![alt text](image.png)
![alt text](image-1.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.