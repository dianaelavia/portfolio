import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Eye, Calendar, Users, Star } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const [visibleProjects, setVisibleProjects] = useState([]);

  const projects = [
    // {
    //   title: 'Coffee Shop System',
    //   description: 'A modern self-checkout system for cafés with user authentication, dynamic menu browsing, cart management, and order processing. Features real-time updates and responsive design.',
    //   tech: ['Java', 'Swing', 'MySQL', 'GUI'],
    //   image: '☕',
    //   status: 'In Development',
    //   link: '#!',
    //   github: '#!',
    //   year: '2023',
    //   team: 'Solo Project',
    //   rating: 4.8,
    //   features: ['User Authentication', 'Cart Management', 'Real-time Updates', 'Payment Processing']
    // },
    {
      title: 'E-Café Platform',
      description: 'A full-stack online coffee ordering platform featuring separate admin and user portals. Includes advanced cart functionality, secure payment processing, user authentication, dynamic menu browsing, and comprehensive order management. Designed with real-time updates and responsive UI for a seamless experience across devices.',
      tech: ['JSP', 'Servlet', 'MySQL', 'Bootstrap'],
      image: '☕',
      status: 'Live',
      link: '#!',
      github: '#!',
      year: '2023',
      team: 'Solo project',
      rating: 4,
      features: ['Admin Portal', 'User Dashboard', 'Order Tracking', 'Analytics']
    },
    {
      title: 'Healthcare Management',
      description: 'A responsive patient onboarding and appointment portal with user authentication, electronic form submission, and integrated booking system. Streamlines the onboarding process through digital document handling and real-time updates. Features a fully redesigned UI optimized for all device types.',
      tech: ['Java', 'JSP','Struts', 'MSSQL','Spring MVC'],
      image: '🏥',
      status: 'Production',
      link: '#!',
      github: '#!',
      year: '2024',
      team: '2 developers',
      rating: 4.2,
      features: ['Patient Management', 'Appointment System', 'Medical Records', 'Reports']
    }
    ,{
      title: 'Finance Tracker',
      description: 'A full-stack personal finance tracking application with budget management, expense categorization, and visual analytics. Designed with a responsive UI and real-time data updates for seamless cross-device usage.',
      tech: ['React', 'Node.js', 'MongoDB', 'Spring Boot'],
      image: '💰',
      status: 'In Development',
      link: '#!',
      github: '#!',
      year: '2025',
      team: 'Solo Project',
      rating: 2,
      features: ['Expense Tracking', 'Budget Planning', 'Data Visualization', 'User Dashboard']
  }

  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectIndex = parseInt(entry.target.dataset.index);
            setVisibleProjects(prev => [...new Set([...prev, projectIndex])]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const projectElements = document.querySelectorAll('.project-card');
    projectElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section-projects">
      <div className="projects-bg-pattern"></div>
      
      <div className="section-header">
        <h2 className="section-title">
          <span className="title-number">02.</span>
          Featured Projects
          <div className="title-line"></div>
        </h2>
        <p className="section-subtitle">
          Showcasing my latest work in software development and innovation
        </p>
      </div>
      
      <div className="projects-container">
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-card ${visibleProjects.includes(index) ? 'animate-in' : ''}`}
              data-index={index}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="project-header">
                <div className="project-image">
                  <span className="project-emoji">{project.image}</span>
                  <div className="project-overlay">
                    <div className="overlay-actions">
                      <a href={project.link} className="overlay-btn" title="Live Demo">
                        <Eye className="w-5 h-5" />
                      </a>
                      <a href={project.github} className="overlay-btn" title="Source Code">
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="project-meta">
                  <div className="project-status-container">
                    <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                      <div className="status-dot"></div>
                      {project.status}
                    </span>
                  </div>
                  <div className="project-rating">
                    <Star className="w-4 h-4 star-icon" />
                    <span>{project.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-title-section">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-info">
                    <span className="project-year">
                      <Calendar className="w-4 h-4" />
                      {project.year}
                    </span>
                    <span className="project-team">
                      <Users className="w-4 h-4" />
                      {project.team}
                    </span>
                  </div>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-features">
                  <h4 className="features-title">Key Features:</h4>
                  <ul className="features-list">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="feature-item">
                        <span className="feature-bullet">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="project-actions">
                  <a href={project.link} className="btn-project primary">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a href={project.github} className="btn-project secondary">
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
              
              <div className="project-glow"></div>
            </div>
          ))}
        </div>
        
        <div className="projects-footer">
          <div className="more-projects">
            <h3>Want to see more?</h3>
            <p>Check out my GitHub for additional projects and contributions</p>
            <a href="https://github.com/dianaelavia" className="github-link" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5" />
              View GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;