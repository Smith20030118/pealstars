import React from 'react';
import { FaLaptop, FaMobile, FaCloud, FaDatabase, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import './Services.css';

function Services() {
  const services = [
    {
      icon: FaLaptop,
      title: 'Web Development',
      description: 'Custom web applications built with the latest technologies. React, Vue, Angular, and more.',
      features: ['Responsive Design', 'Fast Performance', 'SEO Optimized']
    },
    {
      icon: FaMobile,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['iOS Development', 'Android Development', 'Cross-platform']
    },
    {
      icon: FaCloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions.',
      features: ['AWS', 'Google Cloud', 'Azure']
    },
    {
      icon: FaDatabase,
      title: 'Database Design',
      description: 'Optimized database solutions for your application needs.',
      features: ['SQL & NoSQL', 'Data Optimization', 'Backup Systems']
    },
    {
      icon: FaShieldAlt,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security and compliance implementations.',
      features: ['Encryption', 'Compliance', 'Security Audits']
    },
    {
      icon: FaChartLine,
      title: 'Analytics & Optimization',
      description: 'Data-driven solutions to optimize your digital presence.',
      features: ['Performance Tracking', 'User Analytics', 'A/B Testing']
    }
  ];

  return (
    <main className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content fade-in">
          <h1>Our <span className="highlight">Services</span></h1>
          <p>Comprehensive solutions tailored to your business needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="services-intro">
          <h2>What We Offer</h2>
          <p>We provide a full spectrum of software development and technology services</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="service-card">
                <div className="service-icon">
                  <Icon size={50} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="features-list">
                  {service.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>
                <button className="learn-more">Learn More →</button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="process">
        <h2>Our Process</h2>
        <div className="process-steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Discover</h3>
            <p>We understand your business goals and requirements</p>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <h3>Design</h3>
            <p>Create a strategic plan and beautiful designs</p>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <h3>Develop</h3>
            <p>Build robust solutions with clean code</p>
          </div>
          <div className="step">
            <div className="step-number">04</div>
            <h3>Deploy</h3>
            <p>Launch and monitor your application</p>
          </div>
          <div className="step">
            <div className="step-number">05</div>
            <h3>Support</h3>
            <p>Ongoing maintenance and improvements</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>Ready to Get Started?</h2>
        <p>Let's discuss how our services can help your business thrive</p>
        <button className="btn btn-primary btn-large">Contact Us</button>
      </section>
    </main>
  );
}

export default Services;