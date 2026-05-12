import React from 'react';
import './Footer.css';
import logoImage from '../assets/logo.ico';

function Footer() {
  const trustItems = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      ),
      text: 'All our efforts are made possible only because of your support.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
          <text x="12" y="18" textAnchor="middle" fontSize="6" fontWeight="bold" fill="currentColor">80G</text>
        </svg>
      ),
      text: 'Your donations are tax exempted under 80G of the Indian Income Tax Act.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
        </svg>
      ),
      text: 'Your donation transactions are completely safe and secure.',
    },
  ];

  const quickLinks = [
    { label: 'About Act for India', href: '/about' },
    { label: 'Our Programs', href: '/#about' },
    { label: 'Our Team', href: '/' },
    { label: 'Corporate Partnership', href: '/#impact' },
    { label: 'Volunteering & Internship', href: '/#impact' },
    { label: 'Blog', href: '/' },
    { label: 'Contact Us', href: '/#contact' },
  ];

  const socialLinks = [
    {
      label: 'Instagram',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      ),
    },
    {
      label: 'Twitter',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Trust Row */}
        <div className="footer-trust-row" aria-label="Trust badges">
          {trustItems.map((item, i) => (
            <div key={i} className="trust-item">
              <span className="trust-icon" aria-hidden="true">{item.icon}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        {/* Main Section */}
        <div className="footer-main">

          {/* Brand / Contact */}
          <div className="footer-brand">
            <h3>Act for India</h3>
            <p><strong>Email:</strong> actforindiafoundation@gmail.com</p>
            <p><strong>Phone:</strong> 8604456015</p>
            <p><strong>Charity ID:</strong> AAGTM4991A</p>

            {/* Logo */}
            <div className="footer-logo-wrap" aria-label="Act for India logo">
              <img src={logoImage} alt="Act for India" className="footer-logo-image" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-quick-links">
            <h3>Quick Links</h3>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Social Icons - Bottom Center */}
        <div className="footer-social-section" aria-label="Social links">
          <div className="social-links">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © 2024 by Act for India |{' '}
            <a href="/terms">Terms, Conditions &amp; Refund Policy</a>{' '}
            |{' '}
            <a href="/privacy">Privacy Policy</a>
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;