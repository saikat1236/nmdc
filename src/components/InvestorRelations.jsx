import React from 'react';
import { STATS } from '../data/siteData';

export function InvestorRelations() {
  return (
    <section id="investor" className="section section--investor">
      <div className="container">
        <div className="section__header text-center">
          <span className="section__subtitle">Shareholder Value</span>
          <h2 className="section__title">Investor Relations Hub</h2>
          <p className="section__desc">
            Listed on the Abu Dhabi Securities Exchange (ADX: NMDC), we are committed to transparent reporting, high dividend returns, and sustainable governance.
          </p>
        </div>

        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <div key={i} className="stat-card">
              <span className="stat-card__number">{stat.value}</span>
              <span className="stat-card__label">{stat.label}</span>
              <span className="stat-card__change">{stat.change}</span>
            </div>
          ))}
        </div>

        <div className="ir-cta-banner">
          <div className="ir-cta-content">
            <h3>Access Complete Financial Disclosures & Annual Reports</h3>
            <p>Download our Q3 earnings release, management presentation, and audited financial statements.</p>
          </div>
          <div className="ir-cta-buttons">
            <a href="#investor" className="btn btn--primary">View Disclosures</a>
            <a href="#investor" className="btn btn--outline">Earnings Presentation (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  );
}

