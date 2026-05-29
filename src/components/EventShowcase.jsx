import React, { useEffect, useMemo, useState } from 'react';
import './EventShowcase.css';
import educationImg from '../assets/1.jpeg';
import agricultureImg from '../assets/2.jpeg';
import supportImg from '../assets/3.jpeg';

const events = [
  {
    title: 'Education',
    description:
      'Supporting children with learning kits, mentorship sessions, and school-readiness activities.',
    image: educationImg,
    accent: 'blue',
    button: 'Learn More',
  },
  {
    title: 'Agriculture',
    description:
      'Helping farming communities with sustainable methods, skill-building, and growth support.',
    image: agricultureImg,
    accent: 'green',
    button: 'Learn More',
  },
  {
    title: 'Support Poor People',
    description:
      'Delivering essentials, food packs, and direct relief to families facing urgent hardship.',
    image: supportImg,
    accent: 'orange',
    button: 'Learn More',
  },
];

const AUTO_DELAY = 3000;

export default function EventShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % events.length);
    }, AUTO_DELAY);

    return () => window.clearInterval(timerId);
  }, [paused]);

  const deck = useMemo(() => {
    return events.map((event, index) => {
      const distance = (index - activeIndex + events.length) % events.length;

      if (distance === 0) {
        return {
          ...event,
          className: 'event-card is-active',
          style: {
            zIndex: 3,
            transform: 'translate(0, -50%) scale(1)',
            opacity: 1,
          },
        };
      }

      if (distance === 1) {
        return {
          ...event,
          className: 'event-card is-next',
          style: {
            zIndex: 2,
            transform: 'translate(48px, -42%) scale(0.965)',
            opacity: 0.9,
          },
        };
      }

      return {
        ...event,
        className: 'event-card is-back',
        style: {
          zIndex: 1,
          transform: 'translate(92px, -34%) scale(0.93)',
          opacity: 0.6,
        },
      };
    });
  }, [activeIndex]);

  return (
    <section
      id="events"
      className="events-section"
    >
      <div className="events-shell">
        <div className="events-header">
         
          <h2>Active Events</h2>
         
        </div>

        <div className="events-stage" aria-label="Auto-playing event cards">
          <div className="events-particles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          {deck.map((event, index) => (
            <article
              key={event.title}
              className={event.className}
              style={event.style}
              role="button"
              tabIndex={0}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(keyboardEvent) => {
                if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                  keyboardEvent.preventDefault();
                  setActiveIndex(index);
                }
              }}
            >
              <div className={`event-card__image event-card__image--${event.accent}`}>
                <img src={event.image} alt={event.title} />
              </div>

              <div className="event-card__body">
                <span className={`event-pill event-pill--${event.accent}`}>
                  {index === activeIndex ? 'Active Event' : 'Upcoming'}
                </span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <a href="#contact" className="event-card__button">
                  {event.button}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}