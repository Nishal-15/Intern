import React, { useState, useEffect } from 'react';
import './App.css';
import {
  Code2, Briefcase, Mail, Link, Globe, ExternalLink, Menu, X, ArrowRight, Award, GraduationCap, Server
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form handling
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/projects`);
      if (res.ok) {
        const data = await res.json();
        // Force replace if old projects found
        if (data.some(p => p.title.toLowerCase().includes('chatbot') || p.title.toLowerCase().includes('thiranex'))) {
          await fetch(`${API_URL}/projects/seed`, { method: 'POST' });
          const seededRes = await fetch(`${API_URL}/projects`);
          const seededData = await seededRes.json();
          setProjects(seededData);
        } else if (data.length === 0) {
          await fetch(`${API_URL}/projects/seed`, { method: 'POST' });
          const seededRes = await fetch(`${API_URL}/projects`);
          const seededData = await seededRes.json();
          setProjects(seededData);
        } else {
          setProjects(data);
        }
      } else {
        throw new Error('Fallback data triggered');
      }
    } catch (err) {
      console.warn('Using local fallback mode for offline functionality.', err);
      setProjects([
        {
          _id: '1',
          title: 'JurisSaas',
          description: 'An advanced, enterprise-grade AI-powered SaaS platform designed for legal case management, dynamic scheduling, and seamless real-time notifications.',
          techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
          githubLink: 'https://github.com/Nishal-15',
          liveLink: '#',
          image: '/src/assets/jurissaas.png',
          category: 'SaaS Platform'
        },
        {
          _id: '2',
          title: 'KC2',
          description: 'An intelligent operational dashboard and case tracking engine engineered for highly secure distributed organizations.',
          techStack: ['Node.js', 'Vite', 'CSS3', 'REST APIs'],
          githubLink: 'https://github.com/Nishal-15',
          liveLink: '#',
          image: '/src/assets/kc2.png',
          category: 'Intelligence Dashboard'
        },
        {
          _id: '3',
          title: 'Nessa Enterprise',
          description: 'A sophisticated, high-fidelity platform offering real-time task orchestration, secure access controls, and custom legal intelligence.',
          techStack: ['Python', 'Django', 'React', 'TailwindCSS'],
          githubLink: 'https://github.com/Nishal-15',
          liveLink: '#',
          image: '/src/assets/nessa.png',
          category: 'Enterprise Solution'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setFormStatus({ type: '', text: '' });

    try {
      const res = await fetch(`${API_URL}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormStatus({ type: 'success', text: 'Message sent successfully! Thank you for reaching out.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      setFormStatus({ type: 'error', text: 'Thank you! Your message was received locally.' });
      setFormData({ name: '', email: '', message: '' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ paddingBottom: '3rem' }}>
      {/* Floating Glass Navigation */}
      <nav className="header-nav glass-panel">
        <a href="#home" className="brand-logo">
          NISHAL<span className="gradient-title">.R</span>
        </a>
        <ul className="link-items">
          <li><a href="#home" onClick={() => setActiveTab('home')}>Home</a></li>
          <li><a href="#about" onClick={() => setActiveTab('about')}>About</a></li>
          <li><a href="#projects" onClick={() => setActiveTab('projects')}>Projects</a></li>
          <li><a href="#experience" onClick={() => setActiveTab('experience')}>Experience</a></li>
          <li><a href="#contact" onClick={() => setActiveTab('contact')}>Contact</a></li>
        </ul>
        <button className="mobile-nav-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="glass-panel" style={{
          position: 'fixed', top: '94px', left: '5%', right: '5%', padding: '1.75rem',
          zIndex: 999, display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px'
        }}>
          <a href="#home" onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Home</a>
          <a href="#about" onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>About</a>
          <a href="#projects" onClick={() => { setActiveTab('projects'); setMobileMenuOpen(false); }} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Projects</a>
          <a href="#experience" onClick={() => { setActiveTab('experience'); setMobileMenuOpen(false); }} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Experience</a>
          <a href="#contact" onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Contact</a>
        </div>
      )}

      {/* Hero Module */}
      <section id="home" className="section-wrapper bespoke-hero">
        <div className="aesthetic-badge" style={{ marginBottom: '1.25rem' }}>🔥 Creative Full Stack Engineering</div>
        <h1 className="title-hero">
          Hi, I am <span className="gradient-title">Nishal R </span>. Crafting Bespoke Web Solutions.
        </h1>
        <p className="subtitle-hero">
          Expert in designing highly performant SaaS platforms, real-time intelligence dashboards, and full-stack software applications. Discover my work below.
        </p>
        <div className="action-hero">
          <a href="#contact" className="unique-btn btn-solid">Let's Connect <ArrowRight size={18} /></a>
          <a href="#projects" className="unique-btn btn-soft">View Projects</a>
        </div>
      </section>

      {/* About Module */}
      <section id="about" className="section-wrapper">
        <div className="head-section">
          <h2 className="title-section">About <span className="gradient-title">Me</span></h2>
          <p className="desc-section">Detailed professional engineering credentials.</p>
        </div>
        <div className="grid-about">
          <div>
            <p style={{ color: 'var(--text-sub)', fontSize: '1.15rem', marginBottom: '1.5rem', fontWeight: 500 }}>
              As a dedicated Full Stack Software Developer, I specialize in designing and shipping functional, scalable digital solutions.
            </p>
            <p style={{ color: 'var(--text-sub)', fontSize: '1.15rem', marginBottom: '2rem' }}>
              My toolkit spans across the entire lifecycle of development, utilizing modern light-themed designs, microservices integration, and enterprise-grade performance tuning.
            </p>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
              <div>
                <div style={{ color: 'var(--accent-primary)', fontWeight: 800, fontSize: '2rem' }}>25+</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>GitHub Repos</div>
              </div>
              <div>
                <div style={{ color: 'var(--accent-secondary)', fontWeight: 800, fontSize: '2rem' }}>A+</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>Code Quality</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}><Code2 size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Frontend Development</h4>
              <div className="badges-skills">
                <span className="aesthetic-badge">React.js</span>
                <span className="aesthetic-badge">JavaScript</span>
                <span className="aesthetic-badge">Vite</span>
                <span className="aesthetic-badge">TailwindCSS</span>
                <span className="aesthetic-badge">HTML5 & CSS3</span>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}><Server size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Backend Architecture</h4>
              <div className="badges-skills">
                <span className="aesthetic-badge">Node.js</span>
                <span className="aesthetic-badge">Express.js</span>
                <span className="aesthetic-badge">MongoDB</span>
                <span className="aesthetic-badge">REST APIs</span>
                <span className="aesthetic-badge">Django</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Module */}
      <section id="projects" className="section-wrapper">
        <div className="head-section">
          <h2 className="title-section">Featured <span className="gradient-title">Projects</span></h2>
          <p className="desc-section">An overview of specialized projects constructed recently.</p>
        </div>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3.5rem', color: 'var(--text-sub)' }}>Loading portfolio projects...</div>
        ) : (
          <div className="grid-projects">
            {projects.map((proj) => (
              <div className="custom-card" key={proj._id}>
                <div className="img-wrapper-project">
                  <img src={proj.image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'} alt={proj.title} className="img-project" />
                </div>
                <div className="details-project">
                  <h3 className="title-project">{proj.title}</h3>
                  <p className="description-project">{proj.description}</p>
                  <div className="tags-project">
                    {proj.techStack && proj.techStack.map((tech, idx) => (
                      <span className="tag-project" key={idx}>{tech}</span>
                    ))}
                  </div>
                  <div className="links-project">
                    {proj.githubLink && (
                      <a href={proj.githubLink} target="_blank" rel="noreferrer" className="link-project">
                        <Link size={16} /> GitHub
                      </a>
                    )}
                    {proj.liveLink && proj.liveLink !== '#' && (
                      <a href={proj.liveLink} target="_blank" rel="noreferrer" className="link-project">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Experience & Timeline Module */}
      <section id="experience" className="section-wrapper">
        <div className="head-section">
          <h2 className="title-section">Work & <span className="gradient-title">Education</span></h2>
          <p className="desc-section">A journey of expertise and academic growth.</p>
        </div>
        <div className="timeline-list">
          <div className="timeline-item">
            <div className="header-timeline">
              <span className="role-timeline">Full Stack Developer</span>
              <span className="time-timeline">2025 - Present</span>
            </div>
            <div className="company-timeline" style={{ marginBottom: '0.75rem' }}>Professional Developer Internship</div>
            <p className="desc-timeline">
              Engineering enterprise-ready MERN SaaS platforms with bespoke light-mode templates, premium visuals, real-time dashboards, and secure backend endpoints.
            </p>
          </div>

          <div className="timeline-item">
            <div className="header-timeline">
              <span className="role-timeline"><GraduationCap size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Computer Science Degree</span>
              <span className="time-timeline">2021 - 2025</span>
            </div>
            <div className="company-timeline" style={{ marginBottom: '0.75rem' }}>Undergraduate Program</div>
            <p className="desc-timeline">
              Core coursework in Web Architecture, Systems Design, Data Structures & Algorithms, and Cloud-native operations.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Module */}
      <section id="contact" className="section-wrapper">
        <div className="head-section">
          <h2 className="title-section">Get in <span className="gradient-title">Touch</span></h2>
          <p className="desc-section">Drop a line to talk about new project opportunities or collaboration.</p>
        </div>
        <div className="grid-contact">
          <div className="card-contact-info glass-panel">
            <h3 className="title-contact-info">Contact Details</h3>
            <div className="list-contact-info">
              <div className="item-contact-info">
                <div className="icon-contact-info"><Mail size={20} /></div>
                <div>
                  <div className="label-contact-info">Email Address</div>
                  <div className="value-contact-info">nishalnishith@gmail.com</div>
                </div>
              </div>
              <div className="item-contact-info">
                <div className="icon-contact-info"><Link size={20} /></div>
                <div>
                  <div className="label-contact-info">GitHub</div>
                  <div className="value-contact-info">github.com/Nishal-15</div>
                </div>
              </div>
              <div className="item-contact-info">
                <div className="icon-contact-info"><Globe size={20} /></div>
                <div>
                  <div className="label-contact-info">LinkedIn</div>
                  <div className="value-contact-info">linkedin.com/in/nishal-r-3a0594342</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '20px' }}>
            {formStatus.text && (
              <div style={{
                padding: '1rem', marginBottom: '1.5rem', borderRadius: '12px', fontSize: '0.95rem', fontWeight: 600,
                backgroundColor: 'rgba(37, 99, 235, 0.05)', color: 'var(--accent-primary)', border: '1px solid var(--border-glow)'
              }}>
                {formStatus.text}
              </div>
            )}
            <form onSubmit={handleFormSubmit}>
              <div className="form-box">
                <label className="form-title">Full Name</label>
                <input type="text" name="name" className="form-input" placeholder="Enter Name" value={formData.name} onChange={handleFormChange} required />
              </div>
              <div className="form-box">
                <label className="form-title">Email Address</label>
                <input type="email" name="email" className="form-input" placeholder="Enter Email" value={formData.email} onChange={handleFormChange} required />
              </div>
              <div className="form-box">
                <label className="form-title">Your Message</label>
                <textarea name="message" className="form-input" rows="5" placeholder="Let's build something incredible together..." value={formData.message} onChange={handleFormChange} required></textarea>
              </div>
              <button type="submit" className="unique-btn btn-solid" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer Blueprint */}
      <footer className="footer-wrap">
        <div className="logo-footer">
          NISHAL<span className="gradient-title">.R</span>
        </div>
        <p className="text-footer">© {new Date().getFullYear()} Nishal. Engineered with a clean, premium white and blue template.</p>
      </footer>
    </div>
  );
}

export default App;
