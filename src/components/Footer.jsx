import React from 'react';

export function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="container site-footer__inner">
        {/* Column 1: Brand Info */}
        <div className="site-footer__brand">
          <svg className="site-footer__logo-svg" viewBox="0 0 240 48" fill="none" xmlns="http://www.w3.org/2000/svg" height="40">
            <path d="M4 36L20 8L30 22L16 36H4Z" fill="#009de0" />
            <path d="M22 36L34 14L44 28L34 36H22Z" fill="#ffffff" />
            <rect x="4" y="40" width="40" height="4" rx="2" fill="#00b350" />
            <text x="56" y="27" fill="#ffffff" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="21" letterSpacing="2">NMDC</text>
            <text x="57" y="40" fill="#009de0" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="10.5" letterSpacing="4">GROUP</text>
          </svg>
          <p className="site-footer__brand-text">
            NMDC Group is a world-class integrated EPC, marine dredging, and energy construction powerhouse shaping the future of global maritime infrastructure.
          </p>
          <div className="site-footer__social">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="site-footer__social-link" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="site-footer__social-link" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="site-footer__social-link" aria-label="X (Twitter)">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="site-footer__nav-group">
          <h4 className="site-footer__nav-title">Quick Links</h4>
          <ul className="site-footer__nav-list">
            <li><a href="#about" className="site-footer__nav-link">About NMDC Group</a></li>
            <li><a href="#business-units" className="site-footer__nav-link">Our 5 Business Units</a></li>
            <li><a href="#projects" className="site-footer__nav-link">Flagship Projects</a></li>
            <li><a href="#sustainability" className="site-footer__nav-link">Sustainability & ESG</a></li>
            <li><a href="#investor" className="site-footer__nav-link">Investor Relations</a></li>
            <li><a href="#careers" className="site-footer__nav-link">Careers Portal</a></li>
          </ul>
        </div>

        {/* Column 3: Corporate Policies */}
        <div className="site-footer__nav-group">
          <h4 className="site-footer__nav-title">Policies & Governance</h4>
          <ul className="site-footer__nav-list">
            <li><a href="#footer" className="site-footer__nav-link">Code of Business Conduct</a></li>
            <li><a href="#footer" className="site-footer__nav-link">Anti-Bribery & Corruption Policy</a></li>
            <li><a href="#footer" className="site-footer__nav-link">QHSE Integrated Policy</a></li>
            <li><a href="#footer" className="site-footer__nav-link">Speak Up Whistleblower Hotline</a></li>
            <li><a href="#footer" className="site-footer__nav-link">Business Partner Code</a></li>
            <li><a href="#footer" className="site-footer__nav-link">Vendor Registration Portal</a></li>
          </ul>
        </div>

        {/* Column 4: Contact & Locations */}
        <div className="site-footer__nav-group">
          <h4 className="site-footer__nav-title">Contact Us</h4>
          <address className="site-footer__contact">
            <p className="site-footer__contact-item">
              <i className="fa-solid fa-location-dot"></i>
              <span>Al Maqta, Abu Dhabi, United Arab Emirates</span>
            </p>
            <p className="site-footer__contact-item">
              <i className="fa-solid fa-envelope"></i>
              <span>General: <a href="mailto:info@nmdc-group.com">info@nmdc-group.com</a></span>
            </p>
            <p className="site-footer__contact-item">
              <i className="fa-solid fa-user-tie"></i>
              <span>Careers: <a href="mailto:recruitment@nmdc-group.com">recruitment@nmdc-group.com</a></span>
            </p>
            <p className="site-footer__contact-item">
              <i className="fa-solid fa-phone"></i>
              <span>Phone: <a href="tel:+97120000000">+971 2 000 0000</a></span>
            </p>
          </address>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          <p className="site-footer__copyright">&copy; 2026 NMDC Group. All Rights Reserved. Pure Frontend React Application.</p>
        </div>
      </div>
    </footer>
  );
}

