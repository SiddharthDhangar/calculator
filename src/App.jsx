import React from "react";
import { useState } from "react";

const App = () => {
  const [value, setValue] = useState("");
  const arr = [
    "AC",
    "DEL",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  const handleChange = (e) => {
    const val = e.target.value;
    setValue(val);
  };

  const getDisplay = (item) => {
    if (item === "*") return "X";
    if (item === "/") return "÷";
    return item;
  };

  const handleClick = (e) => {
    const id = e.target.id;
    if (id === "AC") {
      setValue("");
    } else if (id === "DEL") {
      setValue((prev) => prev.slice(0, -1));
    } else if (id === "=") {
      handleSubmit();
    } else {
      setValue((prev) => prev + id);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    try {
      const ans = eval(value);
      setValue(ans);
    } catch (error) {
      alert("Invalid Inputs");
    }
  };
  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-black">
      <h1 className="font-semibold text-2xl mb-4 opacity-70">Calculator</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-black p-4 rounded-3xl shadow-2xl w-[320px]"
      >
        <input
          type="text"
          value={value}
          onChange={handleChange}
          className="w-full h-25 mb-4 bg-black text-white text-right text-5xl font-light outline-none border-none"
        />

        {/* Buttons */}
        <div onClick={handleClick} className="grid grid-cols-4 gap-3">
          {arr.map((item, idx) => {
            const isOperator = ["+", "-", "*", "/", "="].includes(item);
            const isSpecial = ["AC", "DEL", "%"].includes(item);

            return (
              <button
                id={item}
                key={idx}
                type="button"
                className={`
                  ${item === "0" ? "col-span-2 w-full justify-start pl-6" : "w-16"}
              h-16 rounded-full 
              flex items-center justify-center
              text-2xl font-medium
              transition active:scale-90

              ${isOperator ? "bg-orange-500 text-white cursor-pointer" : ""}
              ${isSpecial ? "bg-gray-400 text-black cursor-pointer" : ""}
              ${!isOperator && !isSpecial ? "bg-gray-700 text-white cursor-pointer" : ""}
            `}
              >
                {getDisplay(item)}
              </button>
            );
          })}
        </div>
      </form>
    </div>
  );
};

export default App;
