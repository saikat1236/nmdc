import React from 'react';

export function Sustainability() {
  return (
    <section id="sustainability" className="section section--sustainability">
      <div className="container">
        <div className="sustainability-banner">
          <span className="sustainability-badge">ESG & Net-Zero 2030</span>
          <h2 className="sustainability-title">Shaping a Cleaner, More Resilient Maritime World</h2>
          <p className="sustainability-desc">
            We integrate environmental stewardship into every dredging cycle and EPC design. From mangrove restoration initiatives in Abu Dhabi to our zero-spill marine fleet protocol and decarbonized hybrid support vessels, NMDC Group is setting benchmarks in sustainable maritime engineering.
          </p>
          <div className="sustainability-actions">
            <a href="#sustainability" className="btn btn--white">
              Explore Our ESG Report <i className="fa-solid fa-arrow-right" style={{ marginLeft: '8px' }}></i>
            </a>
            <a href="#about" className="btn btn--outline btn--white" style={{ marginLeft: '12px' }}>
              QHSE Certifications
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

