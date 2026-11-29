import React from 'react';

export function NavDrawer({ isOpen, onClose }) {
  return (
    <>
      <div 
        className={`nav-drawer__overlay ${isOpen ? 'nav-drawer__overlay--visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="nav-drawer"
        className={`nav-drawer ${isOpen ? 'nav-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site Navigation"
      >
        <div className="nav-drawer__header container">
          <div className="nav-drawer__logo">
            <svg viewBox="0 0 240 48" fill="none" xmlns="http://www.w3.org/2000/svg" height="38">
              <path d="M4 36L20 8L30 22L16 36H4Z" fill="#009de0" />
              <path d="M22 36L34 14L44 28L34 36H22Z" fill="#ffffff" />
              <rect x="4" y="40" width="40" height="4" rx="2" fill="#00b350" />
              <text x="56" y="27" fill="#ffffff" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="21" letterSpacing="2">NMDC</text>
              <text x="57" y="40" fill="#009de0" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="10.5" letterSpacing="4">GROUP</text>
            </svg>
          </div>
          <button
            type="button"
            id="nav-close"
            className="nav-drawer__close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="nav-drawer__content container">
          <div className="nav-drawer__grid">
            {/* Column 1: About */}
            <div className="nav-drawer__column">
              <h3 className="nav-drawer__section-title">About Us</h3>
              <ul className="nav-drawer__list">
                <li><a href="#about" onClick={onClose} className="nav-drawer__link">Our Story</a></li>
                <li><a href="#about" onClick={onClose} className="nav-drawer__link">Where We Operate</a></li>
                <li><a href="#about" onClick={onClose} className="nav-drawer__link">Leadership</a></li>
                <li><a href="#about" onClick={onClose} className="nav-drawer__link">Our Culture</a></li>
                <li><a href="#about" onClick={onClose} className="nav-drawer__link">Fleet & Equipment</a></li>
                <li><a href="#sustainability" onClick={onClose} className="nav-drawer__link">HSE Standards</a></li>
                <li><a href="#about" onClick={onClose} className="nav-drawer__link">Speak Up Hotline</a></li>
              </ul>
            </div>

            {/* Column 2: Business Units */}
            <div className="nav-drawer__column">
              <h3 className="nav-drawer__section-title">Business Units</h3>
              <ul className="nav-drawer__list">
                <li><a href="#business-units" onClick={onClose} className="nav-drawer__link">NMDC Dredging & Marine</a></li>
                <li><a href="#business-units" onClick={onClose} className="nav-drawer__link">NMDC Energy</a></li>
                <li><a href="#business-units" onClick={onClose} className="nav-drawer__link">NMDC Engineering</a></li>
                <li><a href="#business-units" onClick={onClose} className="nav-drawer__link">NMDC Infra</a></li>
                <li><a href="#business-units" onClick={onClose} className="nav-drawer__link">NMDC LTS</a></li>
              </ul>
            </div>

            {/* Column 3: Work */}
            <div className="nav-drawer__column">
              <h3 className="nav-drawer__section-title">Our Work</h3>
              <ul className="nav-drawer__list">
                <li><a href="#projects" onClick={onClose} className="nav-drawer__link">Featured Projects</a></li>
                <li><a href="#projects" onClick={onClose} className="nav-drawer__link">Energy Infrastructure</a></li>
                <li><a href="#projects" onClick={onClose} className="nav-drawer__link">Marine Dredging</a></li>
                <li><a href="#sustainability" onClick={onClose} className="nav-drawer__link">Sustainability & ESG</a></li>
              </ul>
            </div>

            {/* Column 4: Investor & Corporate */}
            <div className="nav-drawer__column">
              <h3 className="nav-drawer__section-title">Investor & Careers</h3>
              <ul className="nav-drawer__list">
                <li><a href="#investor" onClick={onClose} className="nav-drawer__link">Investor Relations</a></li>
                <li><a href="#investor" onClick={onClose} className="nav-drawer__link">Financial Reporting</a></li>
                <li><a href="#careers" onClick={onClose} className="nav-drawer__link">Careers at NMDC</a></li>
                <li><a href="#news" onClick={onClose} className="nav-drawer__link">Newsroom</a></li>
                <li><a href="#footer" onClick={onClose} className="nav-drawer__link">Suppliers & Procurement</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

