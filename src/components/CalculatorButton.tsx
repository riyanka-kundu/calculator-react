type CalculatorButtonProps = {
  onClick: (value: string) => void;
};

const CalculatorButton = ({ onClick }: CalculatorButtonProps) => {
  const buttonsName = [
    "C",
    "1",
    "2",
    "3",
    "+",
    "4",
    "5",
    "6",
    "-",
    "7",
    "8",
    "9",
    "*",
    "0",
    "/",
    "=",
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {buttonsName.map((btn, index) => {
        let baseClass = "p-4 rounded text-white font-bold text-lg transition";

        if (btn === "C") baseClass += " bg-red-500 hover:bg-red-400";
        else if (btn === "=") baseClass += " bg-green-600 hover:bg-green-500";
        else if (["+", "-", "*", "/"].includes(btn))
          baseClass += " bg-orange-500 hover:bg-orange-400";
        else baseClass += " bg-gray-800 hover:bg-gray-700";

        return (
          <button
            key={index}
            className={baseClass}
            onClick={() => onClick(btn)}
          >
            {btn}
          </button>
        );
      })}
    </div>
  );
};

export default CalculatorButton;
