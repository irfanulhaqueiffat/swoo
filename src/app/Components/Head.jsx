import React from "react";

const Head = () => {
  return (
    <div className="search-bar bg-green-600 flex justify-between">
      {/* Left: Category + Search */}
      <div className="search-left">
        <select className="category">
          <option>All Categories</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Accessories</option>
        </select>

        <input
          type="text"
          placeholder="Search anything..."
          className="search-input"
        />

        <button className="search-btn">🔍</button>
      </div>

      {/* Right: Info */}
      <div className="search-right  flex justify-between">
        <span>FREE SHIPPING OVER $199</span>
        <span>30 DAYS MONEY BACK</span>
        <span>100% SECURE PAYMENT</span>
      </div>
    </div>
  );
};

export default Head;
