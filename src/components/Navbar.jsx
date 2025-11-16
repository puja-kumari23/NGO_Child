import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Smile<span>Bridge</span>
      </Link>

      <div
        className={`nav-links ${isMenuOpen ? "active" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      >
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/campaigns" className="nav-link">Campaigns</Link>
        <Link to="/add-campaign" className="nav-link">Start Campaign</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <button className="nav-btn">Donate</button>
      </div>

      <div
        className="menu-icon"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </div>
    </nav>
  );
};

export default Navbar;
