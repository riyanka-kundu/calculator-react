import { useState } from "react";
import CalculatorButton from "./CalculatorButton";
import Display from "./Display";

const Container = () => {
  const [input, setInput] = useState("");

  const handleButtonClick = (value: string) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        const result = eval(input);
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  return (
    <div
      id="calculator"
      className="calculator border p-4 w-80 mx-auto rounded-xl shadow-lg"
    >
      <Display value={input} />
      <CalculatorButton onClick={handleButtonClick} />
    </div>
  );
};

export default Container;
