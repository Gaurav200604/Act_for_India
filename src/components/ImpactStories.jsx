import React from 'react';
import './ImpactStories.css';
import i1 from '../assets/1.jpeg';
import i2 from '../assets/2.jpeg';
import i3 from '../assets/3.jpeg';
import i4 from '../assets/4.jpeg';
import i5 from '../assets/5.jpeg';
import i6 from '../assets/6.jpeg';

const stories = [
  { 
    img: i1, 
    title: 'Gita Chose to Live a Life of Dignity', 
    description: 'Through community support and vocational training, Gita transformed her life and became an inspiration to many women in her village.' 
  },
  { 
    img: i2, 
    title: 'Sangita is Smart and so is Her Phone!', 
    description: 'Digital literacy programs empowered Sangita to start her own online business and become financially independent.' 
  },
  { 
    img: i3, 
    title: 'Everybody Loves to Make Profit', 
    description: 'With microfinance support, a group of women entrepreneurs turned their small skills into a thriving cooperative business.' 
  },
  { 
    img: i4, 
    title: "That's How It Is At 30,000 kms!", 
    description: 'A journey of resilience and determination, showing how education can create lasting change across miles and communities.' 
  },
  { 
    img: i5, 
    title: 'A conversation with Meera Devi: A businesswoman', 
    description: 'From homemaker to entrepreneur, Meera Devi built a successful business while supporting her community\'s economic growth.' 
  },
  { 
    img: i6, 
    title: 'All the little wonders!!', 
    description: 'Children\'s education initiatives brought hope and opportunity to underprivileged families in rural areas.' 
  },
];

export default function ImpactStories() {
  return (
    <section className="impact-section">
      <div className="page-shell">
        <h2 className="impact-heading">Impact Stories</h2>

        <div className="stories-grid">
          {stories.map((s, idx) => (
            <article key={idx} className="story-card">
              <img src={s.img} alt={s.title} className="story-image" />
              <div className="story-content">
                <h3 className="story-title">{s.title}</h3>
                <p className="story-description">{s.description}</p>
                <button className="read-more-btn">READ MORE</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
