import React, { useState } from "react";
import "./App.css";
import Values from "values.js"; // Make sure you install this package
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [color, setColor] = useState("#2b2e7d");
  const [list, setList] = useState(new Values("#2b2e7d").all(10));

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const colors = new Values(color).all(10);
      setList(colors);
    } catch (error) {
      alert("Invalid Color Code");
    }
  };

  const copyToClipboard = (hex) => {
    navigator.clipboard.writeText(hex);
    toast.success("Color copied to clipboard!");
  };

  return (
    <div className="app">
      <section className="container">
        <h1>Color Generator</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="color"
            name="color"
            className="color"
            onChange={(e) => setColor(e.target.value)}
          />
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            placeholder="#2b2e7d"
          />
          <button type="submit">Submit</button>
        </form>
      </section>

      <section className="colors">
        {list.map((clr, index) => {
          const hex = clr.hexString();
          console.log(clr);
          return (
            <div
              key={index}
              className="color-box"
              style={{
                backgroundColor: hex,
                color: clr.type === "tint" ? "#000" : "#fff",
              }}
              onClick={() => copyToClipboard(hex)}
            >
              <p>{clr.weight}%</p>
              <p>{hex}</p>
            </div>
          );
        })}
      </section>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
