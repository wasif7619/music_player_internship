import React from "react";

const categories = ["All", "Pop", "Rock", "Jazz", "Electronic"];

const CategoryTabs = ({ onSelectCategory }) => {
  const container = {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "15px",
  };

  const buttonStyle = {
    backgroundColor: "#1f1f1f",
    border: "none",
    color: "white",
    padding: "8px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div style={container}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          style={buttonStyle}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#333")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#1f1f1f")}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
