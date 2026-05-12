import React from 'react';
import '../components/About.css';

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="about-panel">
        <div>
          <p className="eyebrow">About Us</p>
          <h2>Who we are</h2>
        </div>
        <p>
          ActForIndia is a placeholder organization created for this demo. We work
          to support education, community programs, and local initiatives across
          regions. This is dummy content for the About page — replace it with
          real copy when ready.
        </p>
      </section>

      <section style={{marginTop: '1.25rem'}} className="about-panel">
        <div>
          <p className="eyebrow">Mission</p>
          <h2>Our mission</h2>
        </div>
        <p>
          Our mission is to enable accessible learning opportunities. This page is
          temporary content to demonstrate routing and page structure.
        </p>
      </section>
    </main>
  );
}
