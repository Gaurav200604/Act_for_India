// import React, { useEffect, useMemo, useState } from 'react';
// import './EventShowcase.css';
// import educationImg from '../assets/1.jpeg';
// import agricultureImg from '../assets/2.jpeg';
// import supportImg from '../assets/3.jpeg';

// const events = [
//   {
//     title: 'Education',
//     description:
//       'Supporting children with learning kits, mentorship sessions, and school-readiness activities.',
//     image: educationImg,
//     accent: 'blue',
//     button: 'Learn More',
//   },
//   {
//     title: 'Agriculture',
//     description:
//       'Helping farming communities with sustainable methods, skill-building, and growth support.',
//     image: agricultureImg,
//     accent: 'green',
//     button: 'Learn More',
//   },
//   {
//     title: 'Support Poor People',
//     description:
//       'Delivering essentials, food packs, and direct relief to families facing urgent hardship.',
//     image: supportImg,
//     accent: 'orange',
//     button: 'Learn More',
//   },
// ];

// const AUTO_DELAY = 3000;

// export default function EventShowcase() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [paused, setPaused] = useState(false);

//   useEffect(() => {
//     if (paused) {
//       return undefined;
//     }

//     const timerId = window.setInterval(() => {
//       setActiveIndex((currentIndex) => (currentIndex + 1) % events.length);
//     }, AUTO_DELAY);

//     return () => window.clearInterval(timerId);
//   }, [paused]);

//   const deck = useMemo(() => {
//     return events.map((event, index) => {
//       const distance = (index - activeIndex + events.length) % events.length;

//       if (distance === 0) {
//         return {
//           ...event,
//           className: 'event-card is-active',
//           style: {
//             zIndex: 3,
//             transform: 'translate(0, -50%) scale(1)',
//             opacity: 1,
//           },
//         };
//       }

//       if (distance === 1) {
//         return {
//           ...event,
//           className: 'event-card is-next',
//           style: {
//             zIndex: 2,
//             transform: 'translate(48px, -42%) scale(0.965)',
//             opacity: 0.9,
//           },
//         };
//       }

//       return {
//         ...event,
//         className: 'event-card is-back',
//         style: {
//           zIndex: 1,
//           transform: 'translate(92px, -34%) scale(0.93)',
//           opacity: 0.6,
//         },
//       };
//     });
//   }, [activeIndex]);

//   return (
//     <section
//       id="events"
//       className="events-section"
//     >
//       <div className="events-shell">
//         <div className="events-header">
         
//           <h2>Active Events</h2>
         
//         </div>

//         <div className="events-stage" aria-label="Auto-playing event cards">
//           <div className="events-particles" aria-hidden="true">
//             <span />
//             <span />
//             <span />
//             <span />
//           </div>

//           {deck.map((event, index) => (
//             <article
//               key={event.title}
//               className={event.className}
//               style={event.style}
//               role="button"
//               tabIndex={0}
//               onMouseEnter={() => setPaused(true)}
//               onMouseLeave={() => setPaused(false)}
//               onClick={() => setActiveIndex(index)}
//               onKeyDown={(keyboardEvent) => {
//                 if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
//                   keyboardEvent.preventDefault();
//                   setActiveIndex(index);
//                 }
//               }}
//             >
//               <div className={`event-card__image event-card__image--${event.accent}`}>
//                 <img src={event.image} alt={event.title} />
//               </div>

//               <div className="event-card__body">
//                 <span className={`event-pill event-pill--${event.accent}`}>
//                   {index === activeIndex ? 'Active Event' : 'Upcoming'}
//                 </span>
//                 <h3>{event.title}</h3>
//                 <p>{event.description}</p>
//                 <a href="#contact" className="event-card__button">
//                   {event.button}
//                 </a>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



import React, { useEffect, useMemo, useState, useCallback } from 'react';
import './EventShowcase.css';
import educationImg from '../assets/1.jpeg';
import agricultureImg from '../assets/2.jpeg';
import supportImg from '../assets/3.jpeg';

const events = [
  {
    title: 'Education',
    description:
      'Supporting children with learning kits, mentorship sessions, and school-readiness activities that nurture curiosity and build bright futures.',
    image: educationImg,
    accent: 'blue',
    pill: { icon: '📚', label: 'Active Event' },
    stats: [
      { value: '2,400+', label: 'Children' },
      { value: '18',     label: 'Schools' },
      { value: '96%',    label: 'Retention' },
    ],
    badge: 'Enrolment Open',
    button: 'Learn More',
  },
  {
    title: 'Agriculture',
    description:
      'Helping farming communities flourish with sustainable methods, hands-on skill-building, and long-term growth support across rural regions.',
    image: agricultureImg,
    accent: 'green',
    pill: { icon: '🌱', label: 'Active Event' },
    stats: [
      { value: '850+',  label: 'Farmers' },
      { value: '32',    label: 'Villages' },
      { value: '3×',    label: 'Yield Gain' },
    ],
    badge: 'Season Ongoing',
    button: 'Learn More',
  },
  {
    title: 'Support People',
    description:
      'Delivering essentials, food packs, and direct relief to families facing urgent hardship — because everyone deserves dignity and care.',
    image: supportImg,
    accent: 'orange',
    pill: { icon: '🤝', label: 'Active Event' },
    stats: [
      { value: '5,100+', label: 'Families' },
      { value: '12',     label: 'Districts' },
      { value: '100%',   label: 'Donated' },
    ],
    badge: 'Urgent Drive',
    button: 'Learn More',
  },
];

const AUTO_DELAY = 3500;

export default function EventShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((index) => {
    if (index === activeIndex) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setTransitioning(false);
    }, 60);
  }, [activeIndex]);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % events.length);
    }, AUTO_DELAY);
    return () => window.clearInterval(id);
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
            transform: 'translate(52px, -42%) scale(0.96)',
            opacity: 0.88,
          },
        };
      }

      return {
        ...event,
        className: 'event-card is-back',
        style: {
          zIndex: 1,
          transform: 'translate(98px, -34%) scale(0.925)',
          opacity: 0.55,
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

        {/* ── Header ── */}
        <div className="events-header">
          <div className="events-kicker">
            <span className="events-kicker-dot" />
            Our Programmes
          </div>
          <h2>
            <em>Active</em> Events
          </h2>
          <p>
            Three pillars of change — from classrooms to farms to kitchen tables.
            Every initiative runs on community trust and your generous support.
          </p>
        </div>

        {/* ── Progress dots ── */}
        <div className="events-dots" role="tablist" aria-label="Select event">
          {events.map((event, i) => (
            <button
              key={event.title}
              className={`events-dot${i === activeIndex ? ' is-active' : ''}`}
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`View ${event.title}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        {/* ── Stage ── */}
        <div
          className="events-stage"
          aria-label="Auto-playing event cards"
          aria-live="polite"
        >
          {/* card count badge */}
          <div className="events-count" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, '0')} / {String(events.length).padStart(2, '0')}
          </div>

          {/* particles */}
          <div className="events-particles" aria-hidden="true">
            <span /><span /><span /><span /><span /><span />
          </div>

          {deck.map((event, index) => (
            <article
              key={event.title}
              className={event.className}
              style={event.style}
              role="button"
              tabIndex={0}
              aria-label={`${event.title} – ${index === activeIndex ? 'active' : 'click to view'}`}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onClick={() => goTo(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  goTo(index);
                }
                if (e.key === 'ArrowRight') goTo((activeIndex + 1) % events.length);
                if (e.key === 'ArrowLeft')  goTo((activeIndex - 1 + events.length) % events.length);
              }}
            >
              {/* ── Left: image ── */}
              <div className={`event-card__image event-card__image--${event.accent}`}>
                <img src={event.image} alt={event.title} loading="lazy" />
                <div className="event-card__image-badge">
                  <span className="event-card__image-badge-dot" />
                  {event.badge}
                </div>
              </div>

              {/* ── Right: content ── */}
              <div className="event-card__body">
                <span className={`event-pill event-pill--${event.accent}`}>
                  <span className="event-pill-icon">{event.pill.icon}</span>
                  {index === activeIndex ? event.pill.label : 'Upcoming'}
                </span>

                <h3>{event.title}</h3>
                <p>{event.description}</p>

                {/* stats */}
                <div className="event-stats" aria-hidden={index !== activeIndex}>
                  {event.stats.map((stat) => (
                    <div className="event-stat" key={stat.label}>
                      <span className="event-stat__value">{stat.value}</span>
                      <span className="event-stat__label">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <a href="#contact" className="event-card__button">
                  {event.button}
                  <span className="event-card__button-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}