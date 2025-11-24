import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { user } = useAuth(); // from your custom hook

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("user");
    navigate("/signin");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Smile<span>Bridge</span>
      </Link>

      <div
        className={`nav-links ${isMenuOpen ? "active" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      >
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/campaigns" className="nav-link">
          Campaigns
        </Link>
        <Link to="/add-campaign" className="nav-link">
          Start Campaign
        </Link>
        <Link to="/about" className="nav-link">
          About
        </Link>
        <Link to="/contact" className="nav-link">
          Contact
        </Link>
        <button className="nav-btn">Donate</button>

        {/* 🔥 ADDED LOGIN / LOGOUT BUTTON HERE */}
        {!user ? (
          <Link to="/signin" className="nav-link">
            Sign In
          </Link>
        ) : (
          <button className="nav-link" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰
      </div>
    </nav>
  );
};

export default Navbar;
