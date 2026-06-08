import React, { useState } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import './Portfolio.css';

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      image: '🛒',
      description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Fitness Tracking App',
      category: 'mobile',
      image: '💪',
      description: 'Cross-platform mobile app for fitness tracking and workout plans',
      tags: ['React Native', 'Firebase']
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      category: 'web',
      image: '📊',
      description: 'Real-time analytics dashboard for business intelligence',
      tags: ['React', 'D3.js', 'Python']
    },
    {
      id: 4,
      title: 'Social Media Manager',
      category: 'web',
      image: '📱',
      description: 'Multi-platform social media management tool',
      tags: ['Vue.js', 'Express', 'PostgreSQL']
    },
    {
      id: 5,
      title: 'Weather Mobile App',
      category: 'mobile',
      image: '🌤️',
      description: 'Real-time weather application with location services',
      tags: ['Flutter', 'REST API']
    },
    {
      id: 6,
      title: 'AI Chatbot System',
      category: 'web',
      image: '🤖',
      description: 'Intelligent chatbot powered by machine learning',
      tags: ['Python', 'TensorFlow', 'React']
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <main className="portfolio-page">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content fade-in">
          <h1>Our <span className="highlight">Portfolio</span></h1>
          <p>Showcasing our best work and success stories</p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="portfolio-filters">
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'web' ? 'active' : ''}`}
            onClick={() => setActiveFilter('web')}
          >
            Web
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'mobile' ? 'active' : ''}`}
            onClick={() => setActiveFilter('mobile')}
          >
            Mobile
          </button>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="portfolio-grid-section">
        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="project-image">{project.image}</div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                <a href="#" className="project-link">
                  View Project <FaExternalLinkAlt size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="portfolio-stats">
        <div className="stats-container">
          <div className="stat-item">
            <h3>200+</h3>
            <p>Projects Delivered</p>
          </div>
          <div className="stat-item">
            <h3>150+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Team Members</p>
          </div>
          <div className="stat-item">
            <h3>99.8%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="portfolio-cta">
        <h2>Have a Project in Mind?</h2>
        <p>Let's work together to bring your ideas to life</p>
        <button className="btn btn-primary btn-large">Start Your Project</button>
      </section>
    </main>
  );
}

export default Portfolio;