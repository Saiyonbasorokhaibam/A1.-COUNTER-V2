import { useState } from "react";
import "./Counter.css";

function CounterBox() {
  const [value, setValue] = useState(0);
  const [delta, setDelta] = useState(1);

  const increase = () => {
    setValue(prev => prev + delta);
  };

  const decrease = () => {
    setValue(prev => prev - delta);
  };

  const updateStep = (e) => {
    const input = parseInt(e.target.value, 10);
    setDelta(!isNaN(input) && input !== 0 ? input : 1);
  };

  const clearAll = () => {
    setValue(0);
    setDelta(1);
  };

  return (
    <section className="page">
      <div className="counter">
        <h2>Smart Counter</h2>

        <div className="row">
          <span>Current:</span> <strong>{value}</strong>
        </div>

        <div className="row">
          <label htmlFor="stepInput">Change by:</label>
          <input
            id="stepInput"
            type="number"
            value={delta}
            onChange={updateStep}
          />
        </div>

        <div className="row">
          <button onClick={decrease}>−</button>
          <button onClick={increase}>+</button>
          <button className="reset" onClick={clearAll}>Reset</button>
        </div>
      </div>
    </section>
  );
}

export default CounterBox;
