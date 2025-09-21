import { useState, useMemo, useCallback } from "react";
import "./style.css"; 

const NumberList = () => {
  const [numbers, setNumbers] = useState([10, 28, 47]);
  const [inputValue, setInputValue] = useState("");

  const largestNumber = useMemo(() => {
    return numbers.length === 0 ? null : Math.max(...numbers);
  }, [numbers]);
  const handleRemove = useCallback(
    (index) => {
      setNumbers((prev) => prev.filter((_, i) => i !== index));
    },
    []
  );

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleAddNumber = () => {
    const numberToAdd = parseInt(inputValue, 10);
    if (!isNaN(numberToAdd)) {
      setNumbers((prev) => [...prev, numberToAdd]);
      setInputValue(""); 
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddNumber();
    }
  };

  return (
    <div className="numberlist-container">
      <h2 className="numberlist-title">Number List</h2>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="number"
          value={inputValue}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder="Enter a number"
          aria-label="Number input"
          style={{ padding: "0.5em", fontSize: "1rem", width: "150px", marginRight: "0.5rem" }}
        />
        <button onClick={handleAddNumber} className="numberlist-btn">
          Add Number
        </button>
      </div>

      <ul className="numberlist-list">
        {numbers.map((num, idx) => (
          <li key={idx} className="numberlist-item">
            <span className="numberlist-value">{num}</span>
            <button
              onClick={() => handleRemove(idx)}
              className="numberlist-remove"
              aria-label={`Remove number ${num}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p className="numberlist-largest">
        Largest: <strong>{largestNumber === null ? "-" : largestNumber}</strong>
      </p>
    </div>
  );
};

export default NumberList;

