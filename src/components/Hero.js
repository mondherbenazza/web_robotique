import React from 'react';
import { smoothScrollTo } from '../utils/animations';

/**
 * Hero Section Component
 * Full-width banner with main title, subtitle and CTA
 */
const Hero = () => {
  const imageBase = `${process.env.PUBLIC_URL}/images`;

  const handleJoinClick = () => {
    window.location.href = 'https://docs.google.com/forms/d/e/1FAIpQLSdTpYtKvZ01bV7l4drV51nnaavL2lEKgLfZNrQUfQcjvu7Yqg/viewform?usp=dialog';
  };

  const handleContactClick = () => {
    smoothScrollTo('contact');
  };

  return (
    <section className="hero-section">
      <div className="hero-media">
        <img
          src={`${imageBase}/bg1.jpg`}
          alt="Un élève assemble un robot dans l'atelier de robotique"
          className="hero-image"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
        <div className="hero-image-shade" aria-hidden="true"></div>
      </div>

      <div className="hero-copy">
        <div className="container-custom hero-copy-inner">
          <h2 className="hero-title">
            <span className="hero-word">Programmer</span>
            <span className="hero-word">Construire</span>
            <span className="hero-word">Innover</span>
          </h2>

          <div className="hero-actions">
            <button
              type="button"
              onClick={handleJoinClick}
              className="hero-button hero-button-primary shadow-xl shadow-primary/40 hover:shadow-2xl hover:shadow-primary/70 hover:brightness-110 ring-2 ring-primary/30 hover:ring-primary/70 animate-glow-pulse"
              aria-label="Rejoindre le club"
            >
              Rejoindre
            </button>

            <button
              type="button"
              onClick={handleContactClick}
              className="hero-button hero-button-secondary"
              aria-label="Aller à la section contact"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
