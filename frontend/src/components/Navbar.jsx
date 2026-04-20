import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          Pinnacle <span>fitness</span>
        </Link>
      </div>

      <div className="nav-center">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/direction" className="nav-link">Location</Link>
        <Link to="/services" className="nav-link">Services</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </div>
      
      <div className="nav-right">
        <Link to="/pricing" className="nav-pricing-btn">See Pricing</Link>
      </div>
    </nav>
  );
};

export default Navbar;

