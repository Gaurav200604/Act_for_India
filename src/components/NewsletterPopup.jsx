import React, { useEffect, useState } from 'react';
import './NewsletterPopup.css';
import popupImage from '../assets/4.jpeg';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', answer: '' });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsOpen(false);
    setFormData({ name: '', email: '', answer: '' });
  };

  return (
    <div className="newsletter-overlay" role="dialog" aria-modal="true" aria-labelledby="newsletter-title">
      <button type="button" className="newsletter-backdrop" aria-label="Close popup" onClick={() => setIsOpen(false)} />

      <div className="newsletter-modal">
        <button type="button" className="newsletter-close" aria-label="Close popup" onClick={() => setIsOpen(false)}>
          ×
        </button>

        <div className="newsletter-visual">
          <img src={popupImage} alt="Community children smiling together" />
        </div>

        <div className="newsletter-content">
          <p className="newsletter-kicker">Stay connected</p>
          <h2 id="newsletter-title">Subscribe and stay connected with us</h2>
          <p className="newsletter-copy">
            Be the first to know about our moving stories, new projects and opportunities. Join our community of changemakers today.
          </p>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
            </label>

            <label>
              Email
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" />
            </label>

            

            <button type="submit" className="newsletter-submit">SUBMIT</button>
          </form>
        </div>
      </div>
    </div>
  );
}