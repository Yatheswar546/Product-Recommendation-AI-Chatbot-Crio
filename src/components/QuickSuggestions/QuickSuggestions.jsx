import React from "react";

const products = ["Jeans", "Smartphone", "Laptop", "T-Shirt"];

const QuickSuggestions = ({ onSelect }) => {
  return (
    <div className="quick-suggestions">
      {products.map((product) => (
        <button
          type="button"
          key={product}
          className="suggestion-card"
          onClick={() => onSelect(product)}
        >
          <strong>{product}</strong>

          <span>Get immediate AI generated response</span>
        </button>
      ))}
    </div>
  );
};

export default QuickSuggestions;
