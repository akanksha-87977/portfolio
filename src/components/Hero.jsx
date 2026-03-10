import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Background Image */}
      <div 
        className="hero-background" 
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80')`
        }}
      >
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Main Content */}
          <motion.div
            className="hero-intro-line"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '60px' }}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
          
          <motion.h1 
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            Akanksha Priya
          </motion.h1>
          
          <motion.div 
            className="hero-roles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <span className="role-item">Full-Stack Developer</span>
            <span className="role-divider">•</span>
            <span className="role-item">AI Engineer</span>
            <span className="role-divider">•</span>
            <span className="role-item">Tech Innovator</span>
          </motion.div>

          <motion.p 
            className="hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            Building intelligent solutions that bridge innovation and impact. 
            Specializing in AI-powered applications and scalable web systems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            <Link to="portfolio" smooth={true} offset={-70} duration={500}>
              <button className="hero-btn hero-btn-primary">
                View My Work
              </button>
            </Link>
            <Link to="contact" smooth={true} offset={-70} duration={500}>
              <button className="hero-btn hero-btn-secondary">
                Get in Touch
              </button>
            </Link>
          </motion.div>

          {/* Social Links - Minimal */}
          <motion.div
            className="hero-social-minimal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <a 
              href="https://github.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a 
              href="https://linkedin.com/in/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="mailto:akankshapriya414@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <Link to="services" smooth={true} offset={-70} duration={500}>
            <div className="scroll-icon">
              <FaArrowDown />
            </div>
            <span>Scroll to explore</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;