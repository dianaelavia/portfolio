import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Briefcase, Award, ChevronRight, ExternalLink } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  const experiences = [
    {
      company: 'Bizmatics India Pvt Limited',
      role: 'Software Developer',
      duration: 'Aug 2023 - July 2025',
      location: 'Mumbai',
      description: 'Developed enterprise healthcare management systems using Java with Struts and Spring frameworks. Led the development of small-scale applications and contributed to scalable solutions for healthcare providers. Focused on enhancing existing modules, integrating new features, and maintaining code quality across projects.',
      highlights: ['Java Development', 'Struts Framework', 'Team Leadership', 'System Architecture'],
      achievements: [
        'Modified and maintained small-scale applications and existing modules to meet evolving business needs.',
        'Conducted research and development to implement new features and improve system capabilities.',
        'Debugged application issues, resolved performance bottlenecks, and ensured codebase stability.',
        'Optimized code for readability, reusability, and long-term maintainability.',
        'Collaborated effectively with cross-functional teams to deliver high-quality, team-based project outcomes.'
      ],
      type: 'previous',      //'current',
      companyUrl: 'https://prognocis.com/',
      skills: ['Java', 'Struts', 'MySQL', 'JSP', 'Servlet', 'HTML/CSS']
    },
    {
      company: 'Infosys', 
      role: 'Operations Executive',
      duration: 'Jul 2018 - Apr 2021',
      location: 'Pune, India',
      description: 'Managed network infrastructure for telecommunications projects, overseeing circuit management and client relations. Gained valuable experience in technical operations and system administration.',
      highlights: ['Network Engineering', 'Client Management', 'Technical Operations', 'Problem Solving'],
      achievements: [
        'Contributed to a major telecommunications project for CenturyLink/Lumen, supporting enterprise-grade infrastructure.',
        'Consistently achieved high circuit disconnection targets while maintaining a low error rate and adhering to SLAs.',
        'Performed infrastructure troubleshooting and system maintenance to support uninterrupted service delivery.',
        'Collaborated closely with a large cross-functional team, including network engineers and onshore client support, to resolve issues and streamline operations.'
      ],
      type: 'previous',
      companyUrl: 'https://www.infosys.com/about.html',
      skills: ['TCP/IP Model','Network Management', 'Client Relations', 'Technical Support']
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemIndex = parseInt(entry.target.dataset.index);
            setVisibleItems(prev => [...new Set([...prev, itemIndex])]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const timelineElements = document.querySelectorAll('.timeline-item');
    timelineElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section-experience">
      <div className="experience-bg-pattern"></div>
      
      <div className="section-header">
        <h2 className="section-title">
          <span className="title-number">03.</span>
          Professional Experience
          <div className="title-line"></div>
        </h2>
        <p className="section-subtitle">
          My journey in technology and software development
        </p>
      </div>

      <div className="experience-container">
        {/* Tab Navigation */}
        <div className="experience-tabs">
          {experiences.map((exp, index) => (
            <button
              key={index}
              className={`tab-button ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              <div className="tab-content">
                <span className="tab-role">{exp.role}</span>
                <span className="tab-company">@ {exp.company}</span>
              </div>
              <div className="tab-indicator"></div>
            </button>
          ))}
        </div>

        {/* Timeline View */}
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className={`timeline-item ${exp.type} ${visibleItems.includes(index) ? 'animate-in' : ''}`}
              data-index={index}
              style={{animationDelay: `${index * 0.3}s`}}
            >
              <div className="timeline-marker">
                <div className="marker-inner">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="marker-glow"></div>
              </div>
              
              <div className="timeline-content">
                <div className="experience-card">
                  <div className="experience-header">
                    <div className="company-info">
                      <div className="company-name-container">
                        <h3 className="company-name">
                          {exp.company}
                          <a href={exp.companyUrl} className="company-link" target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </h3>
                        <span className={`employment-status ${exp.type}`}>
                          {exp.type === 'current' ? 'Current Position' : 'Former Position'}
                        </span>
                      </div>
                      <p className="role-title">{exp.role}</p>
                    </div>
                    
                    <div className="experience-meta">
                      <div className="duration-info">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="location-info">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="experience-description">{exp.description}</p>
                  
                  <div className="achievements-section">
                    <h4 className="achievements-title">
                      <Award className="w-4 h-4" />
                      Key Achievements
                    </h4>
                    <ul className="achievements-list">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="achievement-item">
                          <ChevronRight className="w-4 h-4 achievement-icon" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="skills-section">
                    <h4 className="skills-title">Technologies & Skills</h4>
                    <div className="skills-tags">
                      {exp.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="highlights">
                    <h4 className="highlights-title">Core Competencies</h4>
                    <div className="highlights-grid">
                      {exp.highlights.map((highlight, hIndex) => (
                        <span key={hIndex} className="highlight-tag">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience Summary */}
        {/* <div className="experience-summary">
          <div className="summary-card">
            <h3 className="summary-title">Professional Summary</h3>
            <div className="summary-stats">
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3</div>
                <div className="stat-label">Companies</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
            <p className="summary-description">
              Experienced software developer with a strong background in Java development and enterprise 
              applications. Passionate about creating efficient, scalable solutions and leading development teams.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Experience;