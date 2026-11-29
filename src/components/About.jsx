import React from 'react';

export function About() {
  return (
    <section id="about" className="section section--about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section__subtitle">About NMDC Group</span>
            <h2 className="section__title">
              Pioneering Integrated Marine & Energy Infrastructure
            </h2>
            <p className="about-text">
              Headquartered in Abu Dhabi, NMDC Group is one of the world's most dynamic and integrated engineering, procurement, and construction (EPC) conglomerates. From marine dredging that reshapes coastlines to cutting-edge offshore energy installations, our turnkey solutions drive economic prosperity worldwide.
            </p>
            <p className="about-text">
              Our 5 specialized operating subsidiaries form an agile ecosystem operating across more than a dozen countries, with an advanced modern fleet of over 140 marine vessels and 15,000 skilled experts.
            </p>
            <div className="about-actions">
              <a href="#business-units" className="btn btn--primary">
                Explore Business Units <i className="fa-solid fa-arrow-right" style={{ marginLeft: '8px' }}></i>
              </a>
            </div>
          </div>

          <div className="about-visual">
            <div className="about-visual__card">
              <div className="about-visual__stat-box">
                <span className="about-visual__stat-number">50+</span>
                <span className="about-visual__stat-label">Years of Heritage</span>
              </div>
              <div className="about-visual__stat-box">
                <span className="about-visual__stat-number">140+</span>
                <span className="about-visual__stat-label">Offshore Fleet</span>
              </div>
              <div className="about-visual__stat-box">
                <span className="about-visual__stat-number">15K+</span>
                <span className="about-visual__stat-label">Team Members</span>
              </div>
              <div className="about-visual__stat-box">
                <span className="about-visual__stat-number">100%</span>
                <span className="about-visual__stat-label">Safety Mindset</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

