import React from 'react';
import './GetInvolved.css';

const GetInvolved = () => {
  const options = [
    {
      number: '1',
      title: 'Donate',
      subtitle: 'to Cultivate a Joyful World',
      description: 'Your donation supports hope, dignity, and lasting change for communities across India through everyday action.',
      buttonText: 'Donate',
      buttonLink: '#donate'
    },
    {
      number: '2',
      title: 'Corporate Partnership',
      subtitle: 'Drive Real Change Together',
      description: 'Partner with us to support education, healthcare, and sustainability at scale while creating long-term impact.',
      buttonText: 'Corporate Partnership',
      buttonLink: '#corporate'
    },
    {
      number: '3',
      title: 'Volunteering & Internship',
      subtitle: 'Opportunities',
      description: 'Join as a volunteer or intern and help create meaningful community impact through hands-on work.',
      buttonText: 'Volunteering & Internship',
      buttonLink: '#volunteer'
    }
  ];

  return (
    <section className="get-involved-section">
      <div className="page-shell">
        <h2 className="get-involved-heading">BE A PART OF THE CHANGE AND HELP US CREATE A POSITIVE IMPACT TOGETHER</h2>
        <div className="get-involved-container">
          <div className="options-grid">
            {options.map((option) => (
              <div key={option.number} className="option-card">
                <div className="option-number">{option.number}</div>
                <h3 className="option-title">{option.title}</h3>
                <p className="option-subtitle">{option.subtitle}</p>
                <p className="option-description">{option.description}</p>
                <a href={option.buttonLink} className="option-button">{option.buttonText}</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
