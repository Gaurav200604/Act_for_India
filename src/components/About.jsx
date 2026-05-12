import React from 'react';
import './About.css';
import educationImg from '../assets/5.jpeg';
import supportImg from '../assets/7.jpeg';
import cleaningImg from '../assets/8.jpeg';

const aboutItems = [
  {
    title: 'Education',
    
    image: educationImg,
    text:
      'We create learning opportunities for children through school support, classroom engagement, and programs that help them stay in education.',
  },
  {
    title: 'Support for Poor Communities',
    image: supportImg,
    text:
      'We work with underprivileged families to improve access to basics, guidance, and community support so children can build a better future.',
  },
  {
    title: 'Cleaning and Hygiene',
    image: cleaningImg,
    text:
      'We run cleanliness and hygiene activities that encourage safer surroundings, healthier habits, and a cleaner community for everyone.',
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="page-shell">
        <h1 className="about-heading">About Us</h1>

        <div className="about-stack">
          {aboutItems.map((item, index) => (
            <article className={`about-card ${index % 2 === 1 ? 'reverse' : ''}`} key={item.title}>
              <div className="about-copy">
                <p className="eyebrow">{item.eyebrow}</p>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <a className="read-more" href="#">Read More &gt;</a>
              </div>

              <div className="about-media">
                <img src={item.image} alt={item.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
