import React from 'react';
import './Highlights.css';
import img4 from '../assets/4.jpeg';
import img6 from '../assets/6.jpeg';
import img9 from '../assets/9.jpeg';

const images = [
  { src: img4, title: 'Community Teaching' },
  { src: img6, title: 'Volunteer Network' },
  { src: img9, title: 'Student Success' },
];

export default function Highlights() {
  return (
    <section id="highlights" className="grid image-grid">
      {images.map((item, idx) => (
        <article key={idx} className="card image-card" style={{ backgroundImage: `url(${item.src})` }}>
          <div className="overlay">
            <h3>{item.title}</h3>
          </div>
        </article>
      ))}
    </section>
  );
}
