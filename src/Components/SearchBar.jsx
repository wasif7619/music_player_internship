import React from "react";

const SearchBar = ({ onSearch }) => {
  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    outline: "none",
    border: "none",
    backgroundColor: "#1f1f1f",
    color: "white",
    marginBottom: "10px",
    fontSize: "16px",
  };

  return (
    <input
      type="text"
      placeholder="Search songs..."
      onChange={(e) => onSearch(e.target.value)}
      style={inputStyle}
    />
  );
};

export default SearchBar;
