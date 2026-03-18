import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageCircle, User, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'diana.elavia@techdev.com',
      link: 'mailto:diana.elavia@techdev.com'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      value: 'Available for Remote Work',
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="w-6 h-6" />,
      name: 'GitHub',
      url: 'https://github.com/dianaelavia',
      color: 'github'
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/dianaelavia',
      color: 'linkedin'
    },
    {
      icon: <Twitter className="w-6 h-6" />,
      name: 'Twitter',
      url: 'https://twitter.com/dianaelavia',
      color: 'twitter'
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      name: 'Discord',
      url: '#!',
      color: 'discord'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const isFormValid = formData.name && formData.email && formData.message;

  return (
    <section id="contact" className="section-contact">
      <div className="contact-bg-pattern"></div>
      
      <div className="section-header">
        <h2 className="section-title">
          <span className="title-number">04.</span>
          Get In Touch
          <div className="title-line"></div>
        </h2>
        <p className="section-subtitle">
          Ready to start your next project? Let's collaborate and bring your ideas to life.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-content">
          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-container">
              <div className="form-header">
                <h3 className="form-title">Send a Message</h3>
                <p className="form-description">
                  Fill out the form below and I'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    <User className="w-4 h-4" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <Mail className="w-4 h-4" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    <FileText className="w-4 h-4" />
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    <MessageCircle className="w-4 h-4" />
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Tell me about your project or just say hello..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`submit-btn ${isSubmitting ? 'submitting' : ''} ${!isFormValid ? 'disabled' : ''}`}
                  disabled={isSubmitting || !isFormValid}
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>

                {submitStatus && (
                  <div className={`submit-status ${submitStatus}`}>
                    {submitStatus === 'success' ? (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        <span>Message sent successfully! I'll get back to you soon.</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5" />
                        <span>Failed to send message. Please try again or contact me directly.</span>
                      </>
                    )}
                  </div>
                )}
              </form>
            </div>

          </div>

          {/* Informational Section */}
          <div className="contact-info-visual">
            <div className="info-card">
              <div className="card-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-title">~/portfolio/contact</span>
              </div>
              <div className="terminal-content">
                <div className="code-line">
                  <span className="comment">// Let's build something amazing together</span>
                </div>
                <div className="code-line">
                  <span className="keyword">const</span> <span className="variable">collaboration</span> = {"{"}
                </div>
                <div className="code-line indent-1">
                  <span className="property">availability</span>: <span className="string">"Open for opportunities"</span>,
                </div>
                <div className="code-line indent-1">
                  <span className="property">responseTime</span>: <span className="string">"24 hours"</span>,
                </div>
                <div className="code-line indent-1">
                  <span className="property">interests</span>: [
                </div>
                <div className="code-line indent-2">
                  <span className="string">"Full-stack Development"</span>,
                </div>
                <div className="code-line indent-2">
                  <span className="string">"Java Applications"</span>,
                </div>
                <div className="code-line indent-2">
                  <span className="string">"React Projects"</span>,
                </div>
                <div className="code-line indent-2">
                  <span className="string">"Healthcare Systems"</span>
                </div>
                <div className="code-line indent-1">],</div>
                <div className="code-line indent-1">
                  <span className="property">preferredContact</span>: <span className="string">"email"</span>,
                </div>
                <div className="code-line">{"}"}</div>
                <div className="code-line">
                  <span className="comment">// Ready to start your project?</span>
                </div>
              </div>
            </div>

            {/* <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">⚡</div>
                <div className="stat-number">24h</div>
                <div className="stat-label">Response Time</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🚀</div>
                <div className="stat-number">100%</div>
                <div className="stat-label">Project Success</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💡</div>
                <div className="stat-number">10+</div>
                <div className="stat-label">Projects Delivered</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-number">5+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div> */}

            <div className="tech-showcase">
              <h4 className="showcase-title">Ready to work with</h4>
              <div className="tech-icons">
                <div className="tech-icon-item">☕ Java</div>
                <div className="tech-icon-item">⚛️ React</div>
                <div className="tech-icon-item">🗄️ MySQL</div>
                <div className="tech-icon-item">🌐 Web Dev</div>
                <div className="tech-icon-item">🔧 Spring</div>
                <div className="tech-icon-item">💻 Full Stack</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="contact-cta">
          <div className="cta-content">
            <h3 className="cta-title">Ready to Start Something Amazing?</h3>
            <p className="cta-description">
              Let's discuss your project and see how we can work together to achieve your goals.
            </p>
            <div className="cta-buttons">
              <a href="mailto:diana.elavia@techdev.com" className="cta-btn primary">
                <Mail className="w-5 h-5" />
                Email Me Directly
              </a>
              {/* <a href="#!" className="cta-btn secondary">
                <Phone className="w-5 h-5" />
                Schedule a Call
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;