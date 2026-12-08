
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
}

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
