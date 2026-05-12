import React from 'react';
import './About.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-panel">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Ready for the next section.</h2>
      </div>
      <a href="mailto:hello@actforindia.com" className="primary-action">
        hello@actforindia.com
      </a>
    </section>
  );
}
