import { useState } from "react";

function Calculator() {
  const [result, setResult] = useState("");

  const clickSound = new Audio(
    "/freesound_community-old-radio-button-click-97549.mp3"
  );

  const playSound = () => {
    clickSound.currentTime = 0;
    clickSound.play();
  };

  const handleClick = (value) => {
    playSound();
    setResult((prev) => prev + value);
  };

  const clear = () => {
    playSound();
    setResult("");
  };

  const backspace = () => {
    playSound();
    setResult((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    playSound();

    try {
      const answer = eval(result);
      setResult(answer.toString());
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="calculator">
      <input
        type="text"
        className="display"
        value={result}
        readOnly
      />

      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={backspace}>⌫</button>
        <button onClick={() => handleClick("%")}>%</button>
        <button onClick={() => handleClick("/")}>÷</button>

        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("*")}>×</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button className="equal" onClick={calculate}>
          =
        </button>
      </div>
    </div>
  );
}

export default Calculator;
