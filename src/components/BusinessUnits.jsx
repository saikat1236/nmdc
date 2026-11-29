import React from 'react';
import { BUSINESS_UNITS } from '../data/siteData';

export function BusinessUnits() {
  return (
    <section id="business-units" className="section section--business-units">
      <div className="container">
        <div className="section__header text-center">
          <span className="section__subtitle">Core Operating Pillars</span>
          <h2 className="section__title">Our Business Units</h2>
          <p className="section__desc">
            Five specialized powerhouse divisions delivering end-to-end synergy across energy, marine dredging, civil infrastructure, and logistics.
          </p>
        </div>

        <div className="bu-grid">
          {BUSINESS_UNITS.map((unit) => (
            <article key={unit.id} className="bu-card">
              <div 
                className="bu-card__image" 
                style={{ background: unit.bgGradient }}
              />
              <div className="bu-card__overlay" />
              <div className="bu-card__content">
                <div className="bu-card__badge" style={{ backgroundColor: unit.color }}>
                  {unit.title}
                </div>
                <h3 className="bu-card__title">{unit.name}</h3>
                <p className="bu-card__desc">{unit.description}</p>
                <a href="#projects" className="bu-card__link">
                  Learn More <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

