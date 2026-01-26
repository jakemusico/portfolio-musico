import React, { useState, useEffect, useRef } from 'react';
import { FaGithub, FaSun, FaMoon } from 'react-icons/fa';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const heroTitleRef = useRef(null);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Scroll detection for fade-in animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all skill cards and project cards
    const cards = document.querySelectorAll('.skill-card, .project-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // Typing effect for hero title
  useEffect(() => {
    const title = heroTitleRef.current;
    if (title) {
      title.classList.add('typing');
    }
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
    alert('Thank you! Your message has been sent.');
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Navigation Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="title">Jake Musico</h1>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <div className="dark-mode-toggle">
              <button 
                className="toggle-btn" 
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                title={darkMode ? "Light Mode" : "Dark Mode"}
              >
                {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
              </button>
            </div>
            <div className="social-links">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={24} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 ref={heroTitleRef}>Hi, I'm Jake Musico</h1>
            <p>A passionate full-stack web developer dedicated to creating beautiful, user-friendly applications. With a deep understanding of both front-end and back-end technologies, I specialize in building responsive, scalable, and intuitive digital solutions. My goal is to craft seamless user experiences while ensuring that every project is clean, efficient, and maintainable.</p>
            <a href="#contact" className="cta-button">Get In Touch</a>
          </div>
        </section>

        {/* About Section */}
        <section className="section about-section">
          <div className="section-container">
            <h2>About Me</h2>
            <div className="about-content">
              <div className="about-image">
                <img 
                  src="/jakem.jpg" 
                  alt="Jake Musico" 
                />
              </div>
              <div className="about-text">
                <h3>Who I Am</h3>
                <p>
                  I'm a passionate web developer with a strong foundation in modern web technologies. 
                  I specialize in building responsive, user-centric applications using React, JavaScript, and Node.js. 
                  With a keen eye for design and a love for clean code, I create experiences that not only look great 
                  but perform exceptionally well.
                </p>
                <p style={{ marginTop: '15px' }}>
                  When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                  or collaborating with fellow developers to solve challenging problems.
                </p>
              </div>
            </div>

            {/* Photo Gallery */}
            <div className="photo-gallery">
              <figure className="photo-item">
                <img 
                  src="/jake1.jpg" 
                  alt="Jake in professional setting"
                />
                <figcaption>Professional Development</figcaption>
              </figure>
              <figure className="photo-item">
                <img 
                  src="/jake2.jpg" 
                  alt="Jake working on a project"
                />
                <figcaption>At Work</figcaption>
              </figure>
              <figure className="photo-item">
                <img 
                  src="/jake3.jpg" 
                  alt="Jake at an event"
                />
                <figcaption>Community Engagement</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="section skills-section">
          <div className="section-container">
            <h2>Skills</h2>
            <div className="skills-grid">
              <div className="skill-card">
                <h3>React.js</h3>
                <p>Building interactive user interfaces with modern React patterns and hooks</p>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ '--skill-level': '90%' }}></div>
                </div>
              </div>
              <div className="skill-card">
                <h3>JavaScript</h3>
                <p>Strong proficiency in ES6+ and async programming</p>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ '--skill-level': '95%' }}></div>
                </div>
              </div>
              <div className="skill-card">
                <h3>HTML & CSS</h3>
                <p>Semantic markup and responsive design with modern CSS techniques</p>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ '--skill-level': '92%' }}></div>
                </div>
              </div>
              <div className="skill-card">
                <h3>Node.js</h3>
                <p>Backend development with Express and RESTful API creation</p>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ '--skill-level': '85%' }}></div>
                </div>
              </div>
              <div className="skill-card">
                <h3>Web Design</h3>
                <p>User-centered design and UI/UX principles</p>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ '--skill-level': '88%' }}></div>
                </div>
              </div>
              <div className="skill-card">
                <h3>Responsive Design</h3>
                <p>Mobile-first approach ensuring seamless experiences across devices</p>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ '--skill-level': '91%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section projects-section">
          <div className="section-container">
            <h2>Projects</h2>
            <div className="projects-grid">
              <div className="project-card">
                <div className="project-header">
                  <h3>E-Commerce Platform</h3>
                </div>
                <p className="project-description">
                  A full-stack e-commerce application built with React and Node.js. Features include product listings, 
                  shopping cart functionality, and secure checkout process with payment integration.
                </p>
                <div className="project-tech">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
                <a href="#" className="project-link">View Project →</a>
              </div>
              <div className="project-card">
                <div className="project-header">
                  <h3>Task Management App</h3>
                </div>
                <p className="project-description">
                  A responsive task management application with features like task creation, editing, deletion, 
                  and filtering. Built with React and localStorage for persistent data storage.
                </p>
                <div className="project-tech">
                  <span>React</span>
                  <span>CSS3</span>
                  <span>JavaScript</span>
                </div>
                <a href="#" className="project-link">View Project →</a>
              </div>
              <div className="project-card">
                <div className="project-header">
                  <h3>Weather Application</h3>
                </div>
                <p className="project-description">
                  A weather forecast application that fetches real-time data from a weather API. 
                  Features include location search, weather details, and a beautiful responsive interface.
                </p>
                <div className="project-tech">
                  <span>React</span>
                  <span>API Integration</span>
                  <span>CSS</span>
                </div>
                <a href="#" className="project-link">View Project →</a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section contact-section" id="contact">
          <div className="section-container">
            <h2>Get In Touch</h2>
            <div className="contact-content">
              <p>I'd love to hear from you! Whether you have a question, want to collaborate, or just want to say hello, feel free to reach out using the form below or through any of my social media channels.</p>
              
              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleFormChange}
                    required 
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleFormChange}
                    required 
                    placeholder="your.email@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleFormChange}
                    required 
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button type="submit" className="form-submit">Send Message</button>
              </form>

              <div style={{ marginTop: '40px' }}>
                <p style={{ marginBottom: '20px', color: '#555' }}>Or connect with me directly:</p>
                <div className="contact-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                    GitHub
                  </a>
                  <a href="https://mail.google.com/mail/?view=cm&to=jake.musico@urios.edu.ph" target="_blank" rel="noopener noreferrer" className="contact-link">
                    Email Me
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Jake Musico. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
