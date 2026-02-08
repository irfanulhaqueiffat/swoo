import React from "react";
import Image from "next/image";
import logo from "../../../public/images/logo.png.png";

const Header = () => {
  return (
    <header className="header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="left">
          <span className="badge">Hotline 24/7</span>
          <span className="phone">(025) 3886 25 16</span>
        </div>

        <div className="right">
          <a href="#">Sell on Swoo</a>
          <a href="#">Order Tracking</a>

          <select>
            <option>USD</option>
            <option>BDT</option>
          </select>

          <select>
            <option>Eng</option>
            <option>বাংলা</option>
          </select>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="logo">
                 <Image
            src={logo}
            alt="Logo"
            width={130}
            height={20}
          />    
         
       
        </div>

        <nav className="nav">
          <a href="#">Homes</a>
          <a href="#">Pages</a>
          <a href="#">Products</a>
          <a href="#">Contact</a>
        </nav>

        <div className="actions">
          <div className="icon">♡</div>
          <div className="icon">👤</div>

          <div className="cart">
            <span className="count">5</span>
            <span className="price">$1,689.00</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
