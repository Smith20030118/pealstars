import React from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaCode, FaMobile, FaCloud, FaAi, FaChartLine } from 'react-icons/fa';
import './Home.css';

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content fade-in">
          <h1>Welcome to <span className="highlight">superDevs</span></h1>
          <p className="hero-subtitle">Elite Software Development Solutions for the Future</p>
          <p className="hero-description">
            We transform your vision into powerful, scalable digital solutions. 
            From web applications to mobile apps, we deliver excellence.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary">
              Start Your Project
            </Link>
            <Link to="/services" className="btn btn-secondary">
              Explore Services
            </Link>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="floating-card card1">
            <FaCode size={40} color="#00d4ff" />
            <p>Clean Code</p>
          </div>
          <div className="floating-card card2">
            <FaRocket size={40} color="#00ff88" />
            <p>Fast Deploy</p>
          </div>
          <div className="floating-card card3">
            <FaMobile size={40} color="#ff006e" />
            <p>Mobile Ready</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-header">
          <h2>Why Choose superDevs?</h2>
          <p>We combine innovation, expertise, and dedication to deliver outstanding results</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FaRocket />
            </div>
            <h3>Fast Performance</h3>
            <p>Lightning-fast applications optimized for speed and efficiency</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaCode />
            </div>
            <h3>Clean Architecture</h3>
            <p>Scalable and maintainable code following best practices</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaMobile />
            </div>
            <h3>Responsive Design</h3>
            <p>Perfect on all devices - desktop, tablet, and mobile</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaCloud />
            </div>
            <h3>Cloud Ready</h3>
            <p>Deploy anywhere with cloud-native solutions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaAi />
            </div>
            <h3>AI Integration</h3>
            <p>Leverage cutting-edge AI and machine learning technologies</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaChartLine />
            </div>
            <h3>Growth Focused</h3>
            <p>Solutions designed to scale with your business</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Ideas?</h2>
          <p>Let's work together to create something amazing</p>
          <Link to="/contact" className="btn btn-primary btn-large">
            Get Started Today
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;