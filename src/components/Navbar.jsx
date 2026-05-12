import React, { useState } from 'react';
import './Navbar.css';
import logoImage from '../assets/logo.ico';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Logo and Brand */}
        <a href="/" className="brand" aria-label="Act for India" onClick={closeMenu}>
          <div className="brand-logo-wrap">
            <img src={logoImage} alt="Act for India" className="brand-logo" />
          </div>
          <span className="brand-tagline">Rooted in India,<br />Rising for India</span>
        </a>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} id="primary-navigation" aria-label="Primary">
          <a href="/#programs" onClick={closeMenu}>Programs</a>
          <a href="/#team" onClick={closeMenu}>Our Team</a>
          <a href="/#partnership" onClick={closeMenu}>CSR Partnership</a>
          <a href="/#volunteer" onClick={closeMenu}>Volunteer & Internship</a>
          <a href="/#donate" className="nav-cta nav-cta-mobile" onClick={closeMenu}>
            Donate
          </a>
        </nav>

        {/* Donate Button */}
        <a href="/#donate" className="nav-cta nav-cta-desktop">
          Donate
        </a>
      </div>
    </header>
  );
}
