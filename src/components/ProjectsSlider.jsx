import React, { useState } from 'react';
import { PROJECTS } from '../data/siteData';

export function ProjectsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="projects" className="section section--projects">
      <div className="container">
        <div className="section__header-row">
          <div>
            <span className="section__subtitle">Flagship Portfolio</span>
            <h2 className="section__title">Latest Projects</h2>
          </div>
          <div className="slider-controls">
            <button 
              type="button" 
              className="slider-btn slider-btn--prev" 
              onClick={prevSlide}
              aria-label="Previous Project"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button 
              type="button" 
              className="slider-btn slider-btn--next" 
              onClick={nextSlide}
              aria-label="Next Project"
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="projects-grid-desktop">
          {PROJECTS.map((project, idx) => (
            <article key={project.id} className="project-card">
              <div 
                className="project-card__image" 
                style={{ background: project.gradient }}
              >
                <span className="project-card__tag">{project.tag}</span>
              </div>
              <div className="project-card__content">
                <span className="project-card__sector">{project.sector}</span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <a href="#projects" className="project-card__link">
                  View Project Details <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

