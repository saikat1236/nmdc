import React from 'react';

export function Header({ isScrolled, onToggleNav, isNavOpen, lang, onToggleLang }) {
  return (
    <header id="site-header" className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        {/* Brand Logo */}
        <a href="#hero" className="site-header__logo" aria-label="NMDC Group Home">
          <svg className="site-header__logo-svg" viewBox="0 0 240 48" fill="none" xmlns="http://www.w3.org/2000/svg" height="42">
            <path d="M4 36L20 8L30 22L16 36H4Z" fill="#009de0" />
            <path d="M22 36L34 14L44 28L34 36H22Z" fill="#ffffff" />
            <rect x="4" y="40" width="40" height="4" rx="2" fill="#00b350" />
            <text x="56" y="27" fill="#ffffff" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="21" letterSpacing="2">NMDC</text>
            <text x="57" y="40" fill="#009de0" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="10.5" letterSpacing="4">GROUP</text>
          </svg>
        </a>

        {/* Right Actions */}
        <div className="site-header__actions">
          <button
            type="button"
            id="lang-switch"
            className="site-header__lang-btn"
            onClick={onToggleLang}
            aria-label="Toggle language between English and Arabic"
          >
            {lang === 'en' ? 'العربية' : 'EN'}
          </button>

          <button
            type="button"
            id="nav-toggle"
            className={`site-header__nav-toggle ${isNavOpen ? 'site-header__nav-toggle--active' : ''}`}
            onClick={onToggleNav}
            aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isNavOpen}
          >
            <span className="site-header__hamburger-bar"></span>
            <span className="site-header__hamburger-bar"></span>
            <span className="site-header__hamburger-bar"></span>
          </button>
        </div>
      </div>
    </header>
  );
}

