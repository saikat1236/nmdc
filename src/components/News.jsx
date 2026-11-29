import React from 'react';
import { NEWS } from '../data/siteData';

export function News() {
  return (
    <section id="news" className="section section--news">
      <div className="container">
        <div className="section__header text-center">
          <span className="section__subtitle">Media Centre</span>
          <h2 className="section__title">Latest News & Press Releases</h2>
          <p className="section__desc">Stay informed with the latest milestones, contract awards, and corporate announcements.</p>
        </div>

        <div className="news-grid">
          {NEWS.map((item) => (
            <article key={item.id} className="news-card">
              <div className="news-card__image" style={{ background: item.gradient }}>
                <span className="news-card__category">{item.category}</span>
              </div>
              <div className="news-card__content">
                <span className="news-card__date">{item.date}</span>
                <h3 className="news-card__title">{item.title}</h3>
                <p className="news-card__excerpt">{item.excerpt}</p>
                <a href="#news" className="news-card__link">
                  Read Full Story <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

