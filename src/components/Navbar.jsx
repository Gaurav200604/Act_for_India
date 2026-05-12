import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logoImage from '../assets/logo.ico';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Logo and Brand */}
        <a href="/" className="brand" aria-label="Act for India">
          <div className="brand-logo-wrap">
            <img src={logoImage} alt="Act for India" className="brand-logo" />
          </div>
          <span className="brand-tagline">Rooted in India,<br />Rising for India</span>
        </a>

        {/* Navigation Links */}
        <nav className="nav-links" aria-label="Primary">
          <a href="/#programs">Programs</a>
          <a href="/#team">Our Team</a>
          <a href="/#partnership">CSR Partnership</a>
          <a href="/#volunteer">Volunteer & Internship</a>
        </nav>

        {/* Donate Button */}
        <a href="/#donate" className="nav-cta">
          Donate
        </a>
      </div>
    </header>
  );
}
