import React from 'react';

export function Careers() {
  return (
    <section id="careers" className="section section--careers">
      <div className="container">
        <div className="careers-split">
          <div className="careers-split__left">
            <span className="careers-label">Talent & Culture</span>
            <h2 className="careers-title">Build a Rewarding Career With an Industry Leader</h2>
            <p className="careers-desc">
              Join a high-caliber multinational family of over 15,000 engineers, marine captains, offshore specialists, and visionary leaders shaping global maritime and clean energy landscapes.
            </p>
            <div className="careers-actions">
              <a href="#careers" className="btn btn--white">
                Explore Current Openings <i className="fa-solid fa-arrow-right" style={{ marginLeft: '8px' }}></i>
              </a>
              <a href="#about" className="btn btn--outline btn--white" style={{ marginLeft: '12px' }}>
                Life at NMDC
              </a>
            </div>
          </div>
          <div className="careers-split__right">
            <div className="careers-visual">
              <div className="careers-stat-badge">
                <span className="careers-stat-number">12+</span>
                <span className="careers-stat-text">Countries of Operation</span>
              </div>
              <div className="careers-stat-badge">
                <span className="careers-stat-number">15K+</span>
                <span className="careers-stat-text">Empowered People</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

