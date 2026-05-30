import React from 'react';
import './Hero.css';
import event1Img from '../assets/events/event1_page-0001.jpg';
import img6 from '../assets/6.jpeg';
import img9 from '../assets/9.jpeg';

export default function Hero() {
  return (
    <section className="hero-hero slideshow-section">
      <div className="slideshow" aria-hidden>
        <div className="slide s1" style={{ backgroundImage: `url(${event1Img})` }}>
          <div className="hero-overlay" aria-hidden="false">
            <div className="hero-overlay-inner">
              <div className="eyebrow">New Event.</div>
              <h1 className="hero-title">Yamuna River Cleaning</h1>

              <p className="hero-lead small">On 17th May 2026, Act for India Foundation launched its first ever official campaign at the river bank — and India's youth answered the call like never before.</p>

              <ul className="hero-stats-list compact">
                <li>200+ volunteers (Delhi University)</li>
                <li>1,320 kg waste removed</li>
                <li>100% biodegradable supplies</li>
                <li>Hundreds enrolled as change-agents</li>
              </ul>

              <div className="hero-actions">
                <a href="#events" className="primary-action">See Event</a>
                <a href="#contact" className="status-pill">Join Next</a>
              </div>
            </div>
          </div>
        </div>
        <div className="slide s2" style={{ backgroundImage: `url(${img6})` }} />
        <div className="slide s3" style={{ backgroundImage: `url(${img9})` }} />
      </div>
    </section>
  );
}
