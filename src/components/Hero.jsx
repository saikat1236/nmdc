import React from 'react';

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div 
        className="hero__image"
        style={{
          background: 'radial-gradient(ellipse at 70% 30%, #0085cc 0%, #002438 55%, #00121d 100%)',
        }}
      >
        <div className="hero__pattern" aria-hidden="true"></div>
      </div>
      <div className="hero__overlay"></div>

      <div className="container hero__content-wrapper">
        <div className="hero__content">
          <span className="hero__tagline">Global Integrated EPC & Marine Powerhouse</span>
          <h1 className="hero__title">
            Engineering Prosperity.<br />
            <span>Empowering Energy.</span>
          </h1>
          <p className="hero__description">
            Delivering offshore energy platforms, vital maritime waterways, and sustainable land reclamation projects across the Middle East, Africa, and South Asia.
          </p>
          <div className="hero__cta-group">
            <a href="#about" className="btn btn--primary">Discover Our Legacy</a>
            <a href="#projects" className="btn btn--outline btn--white">Explore Mega-Projects</a>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <a href="#about" aria-label="Scroll to content">
          <span className="hero__scroll-mouse"></span>
        </a>
      </div>
    </section>
  );
}

