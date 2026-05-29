import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import StatsBanner from './components/StatsBanner';
import ImpactStories from './components/ImpactStories';
import GetInvolved from './components/GetInvolved';
import EventShowcase from './components/EventShowcase';
import Footer from './components/Footer';
import NewsletterPopup from './components/NewsletterPopup';
import AboutPage from './pages/AboutPage';


function Home() {
  return (
    <>
      <Hero />
      <main className="page-shell">
        <About />
      </main>
      <EventShowcase />
      <StatsBanner />
    </>
  );
}

function App() {
  return (
    <>
      <NewsletterPopup />
      <Navbar />
      <Routes>
        <Route path="/" element={<>
          <Home />
          <ImpactStories />
          <GetInvolved />
        </>} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
