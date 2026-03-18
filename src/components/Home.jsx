import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, Phone, ExternalLink, Code, Database, Globe, Monitor, Cpu, Zap } from 'lucide-react';
import './Home.css';

const Home = () => {
  const email = 'diana.elavia@techdev.com';
  const phone = '+1 (555) 123-4567';
  
  const techStack = [
    { name: 'Java', icon: <Code className="w-5 h-5" />, level: 90 },
    { name: 'React JS', icon: <Globe className="w-5 h-5" />, level: 85 },
    { name: 'Spring', icon: <Cpu className="w-5 h-5" />, level: 80 },
    { name: 'MySQL', icon: <Database className="w-5 h-5" />, level: 75 },
    { name: 'HTML/CSS', icon: <Monitor className="w-5 h-5" />, level: 95 },
    { name: 'Bootstrap', icon: <Zap className="w-5 h-5" />, level: 88 }
  ];

  const [typedText, setTypedText] = useState('');
  const fullText = 'SOFTWARE DEVELOPER';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContacts = (e) => {
    e.preventDefault();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="section-home">
      <div className="home-bg-pattern"></div>
      <div className="home-container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="greeting">
              <span className="greeting-text">Hello World! I'm</span>
            </div>
            <h1 className="dev-name">
              Diana Elavia
              <div className="name-underline"></div>
            </h1>
            <div className="job-title-container">
              <span className="job-prefix">//&nbsp;</span>
              <span className="job-title">{typedText}</span>
              <span className="cursor">|</span>
            </div>
            <p className="description">
              A passionate software developer dedicated to crafting reliable and user-friendly applications. 
              I'm actively seeking a role where I can apply my knowledge, gain practical experience in coding 
              and debugging, and continue to learn and grow alongside a collaborative team.
            </p>
            
            <div className="contact-buttons">
              {/* <a href={`mailto:${email}`} className="contact-btn primary">
                <Mail className="w-5 h-5" />
                Get In Touch
              </a> */}
               <a href="#contact" className="contact-btn primary" onClick={scrollToContacts}>
                <ExternalLink className="w-5 h-5" />
                Get In Touch
              </a>
              <a href="#projects" className="contact-btn secondary" onClick={scrollToProjects}>
                <ExternalLink className="w-5 h-5" />
                View Work
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/dianaelavia" className="social-link" target="_blank" rel="noopener noreferrer">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/dianaelavia" className="social-link" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href={`mailto:${email}`} className="social-link">
                <Mail className="w-6 h-6" />
              </a>
              <a href={`tel:${phone}`} className="social-link">
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-card">
              <div className="profile-image">
                <div className="image-placeholder">
                  <Code className="w-16 h-16" />
                </div>
                <div className="status-indicator"></div>
              </div>
              <div className="profile-info">
                <h3>Diana Elavia</h3>
                <p>Full-Stack Developer</p>
                <div className="location">
                  <span>📍 Available for Remote Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tech-section">
          <h3 className="tech-title">
            <span className="tech-bracket">&lt;</span>
            Technology Arsenal
            <span className="tech-bracket">/&gt;</span>
          </h3>
          
          <div className="tech-categories">
            {/* Frontend Technologies */}
            <div className="tech-category">
              <h4 className="category-title">
                <Monitor className="w-5 h-5" />
                Frontend Technologies
              </h4>
              <div className="tech-items">
                <div className="tech-badge frontend">
                  <span className="badge-icon">🌐</span>
                  <span className="badge-name">HTML</span>
                </div>
                <div className="tech-badge frontend">
                  <span className="badge-icon">🎨</span>
                  <span className="badge-name">CSS</span>
                </div>
                <div className="tech-badge frontend">
                  <span className="badge-icon">⚡</span>
                  <span className="badge-name">Bootstrap</span>
                </div>
                <div className="tech-badge frontend">
                  <span className="badge-icon">⚛️</span>
                  <span className="badge-name">React JS</span>
                </div>
              </div>
            </div>

            {/* Backend Technologies */}
            <div className="tech-category">
              <h4 className="category-title">
                <Code className="w-5 h-5" />
                Backend Technologies
              </h4>
              <div className="tech-items">
                <div className="tech-badge backend">
                  <span className="badge-icon">☕</span>
                  <span className="badge-name">Java</span>
                </div>
                <div className="tech-badge backend">
                  <span className="badge-icon">📄</span>
                  <span className="badge-name">JSP/Servlets</span>
                </div>
                <div className="tech-badge backend">
                  <span className="badge-icon">🔧</span>
                  <span className="badge-name">Struts</span>
                </div>
                <div className="tech-badge backend">
                  <span className="badge-icon">🍃</span>
                  <span className="badge-name">Spring MVC</span>
                </div>
                <div className="tech-badge backend">
                  <span className="badge-icon">🚀</span>
                  <span className="badge-name">Spring Boot</span>
                </div>
              </div>
            </div>

            {/* Database */}
            <div className="tech-category">
              <h4 className="category-title">
                <Database className="w-5 h-5" />
                Database
              </h4>
              <div className="tech-items">
                <div className="tech-badge database">
                  <span className="badge-icon">🗄️</span>
                  <span className="badge-name">MySQL</span>
                </div>
                <div className="tech-badge database">
                  <span className="badge-icon">💾</span>
                  <span className="badge-name">MS SQL</span>
                </div>
              </div>
            </div>

            {/* AI Tools */}
            <div className="tech-category">
              <h4 className="category-title">
                <Zap className="w-5 h-5" />
                AI Tools
              </h4>
              <div className="tech-items">
                <div className="tech-badge ai">
                  <span className="badge-icon">🤖</span>
                  <span className="badge-name">Claude</span>
                </div>
                <div className="tech-badge ai">
                  <span className="badge-icon">💬</span>
                  <span className="badge-name">ChatGPT</span>
                </div>
                <div className="tech-badge ai">
                  <span className="badge-icon">✨</span>
                  <span className="badge-name">Gemini</span>
                </div>
                <div className="tech-badge ai">
                  <span className="badge-icon">⌨️</span>
                  <span className="badge-name">Cursor</span>
                </div>
              </div>
            </div>

            {/* Version Control */}
            <div className="tech-category">
              <h4 className="category-title">
                <Cpu className="w-5 h-5" />
                Version Control
              </h4>
              <div className="tech-items">
                <div className="tech-badge tools">
                  <span className="badge-icon">🔀</span>
                  <span className="badge-name">Git</span>
                </div>
                <div className="tech-badge tools">
                  <span className="badge-icon">🔀</span>
                  <span className="badge-name">TortoiseSVN</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <ChevronDown className="w-6 h-6 scroll-arrow" />
        </div>
      </div>
    </section>
  );
};

export default Home;