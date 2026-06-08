import React from 'react';
import { FaUsers, FaTarget, FaLightbulb, FaTrophy } from 'react-icons/fa';
import './About.css';

function About() {
  const team = [
    {
      name: 'Alex Johnson',
      role: 'CEO & Co-founder',
      image: '👨‍💼'
    },
    {
      name: 'Sarah Chen',
      role: 'CTO & Co-founder',
      image: '👩‍💻'
    },
    {
      name: 'Michael Torres',
      role: 'Lead Developer',
      image: '👨‍🔬'
    },
    {
      name: 'Emma Davis',
      role: 'Design Lead',
      image: '👩‍🎨'
    }
  ];

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content fade-in">
          <h1>About <span className="highlight">superDevs</span></h1>
          <p className="about-subtitle">Building the future, one line of code at a time</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            Founded in 2018, superDevs started with a simple mission: to deliver exceptional software solutions 
            that empower businesses to thrive in the digital age. What began as a small team of passionate developers 
            has grown into a powerhouse of innovation and excellence.
          </p>
          <p>
            Today, we're proud to have worked with over 200+ clients across various industries, helping them 
            transform their digital vision into reality. Our commitment to quality, innovation, and customer 
            satisfaction remains unwavering.
          </p>
        </div>
        <div className="story-stats">
          <div className="stat">
            <h3>200+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat">
            <h3>150+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat">
            <h3>50+</h3>
            <p>Team Members</p>
          </div>
          <div className="stat">
            <h3>6+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">
              <FaLightbulb />
            </div>
            <h3>Innovation</h3>
            <p>We constantly push boundaries and explore new technologies to deliver cutting-edge solutions.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <FaTarget />
            </div>
            <h3>Excellence</h3>
            <p>We maintain the highest standards in every project, ensuring quality that exceeds expectations.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <FaUsers />
            </div>
            <h3>Collaboration</h3>
            <p>We work closely with our clients, treating their success as our own.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <FaTrophy />
            </div>
            <h3>Integrity</h3>
            <p>Honesty, transparency, and accountability guide everything we do.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <h2>Meet Our Team</h2>
        <p className="team-intro">Talented individuals united by a passion for excellence</p>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-member">
              <div className="member-avatar">{member.image}</div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;