import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../Assets/logo.jpeg";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    // Clear login state
    localStorage.removeItem("isLoggedIn");
    alert("You have been logged out!");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Left Logo */}
      <div className="nav-logo" onClick={() => navigate("/")}>
        <img src={logo} height={50} alt="Animal Care Logo" />
        <p>Animal Care</p>
      </div>

      {/* Center Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li>
          <Link to="/emergency" className="emergency-link">
            Emergency Help
          </Link>
        </li>
      </ul>

      {/* Right Buttons */}
      <div className="nav-auth">
        {!isLoggedIn ? (
          <>
            <Link to="/signup">
              <button className="nav-btn">Signup</button>
            </Link>
            <Link to="/login">
              <button className="nav-btn">Login</button>
            </Link>
          </>
        ) : (
          <button className="nav-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

        <Link to="/donate">
          <button className="nav-btn donate-btn">Donate</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
