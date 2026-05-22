// FeaturedProjects.jsx - Project Showcase

import React from 'react'
import './FeaturedProjects.css'

function FeaturedProjects() {
  const baseUrl = import.meta.env.BASE_URL

  const projects = [
    {
      id: 1,
      image: baseUrl + 'images/project-golden-hour.jpg',
      alt: 'Golden Hour Collection',
      category: 'Fashion Editorial',
      year: '2024',
      title: 'Golden Hour Collection',
      description: 'A series exploring the interplay of natural golden hour light with contemporary fashion, shot across three iconic locations.',
      reverse: false
    },
    {
      id: 2,
      image: baseUrl + 'images/project-urban-souls.jpg',
      alt: 'Urban Souls',
      category: 'Street Portrait',
      year: '2024',
      title: 'Urban Souls',
      description: 'Capturing the raw authenticity of city dwellers in their natural environments, celebrating individual stories.',
      reverse: true
    },
    {
      id: 3,
      image: baseUrl + 'images/project-ethereal.jpg',
      alt: 'Ethereal Dreams',
      category: 'Fine Art',
      year: '2023',
      title: 'Ethereal Dreams',
      description: 'An exploration of movement, fabric, and light creating dreamlike compositions that blur reality.',
      reverse: false
    }
  ]

  return (
    <section className="featured-projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Featured Work</span>
          <h2 className="section-title">
            <span className="title-bold">Selected</span>
            <span className="title-italic">Projects</span>
          </h2>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.reverse ? 'reverse' : ''}`}
            >
              <div className="project-image">
                <img src={project.image} alt={project.alt} />
                <div className="viewfinder">
                  <span className="corner tl"></span>
                  <span className="corner tr"></span>
                  <span className="corner bl"></span>
                  <span className="corner br"></span>
                </div>
              </div>

              <div className="project-info">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className="project-year">{project.year}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <a href="#" className="project-link">View Project</a>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <a href="#" className="btn-view-all">View All Projects</a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects