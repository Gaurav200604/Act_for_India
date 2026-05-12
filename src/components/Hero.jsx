import React from 'react';
import './Hero.css';
import img4 from '../assets/4.jpeg';
import img6 from '../assets/6.jpeg';
import img9 from '../assets/9.jpeg';

export default function Hero() {
  return (
    <section className="hero-hero slideshow-section">
      <div className="slideshow" aria-hidden>
        <div className="slide s1" style={{ backgroundImage: `url(${img4})` }} />
        <div className="slide s2" style={{ backgroundImage: `url(${img6})` }} />
        <div className="slide s3" style={{ backgroundImage: `url(${img9})` }} />
      </div>
    </section>
  );
}
