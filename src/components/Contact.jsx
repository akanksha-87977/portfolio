import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      info: 'akankshapriya414@gmail.com',
      link: 'mailto:akankshapriya414@gmail.com',
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      info: '+91-8797761476',
      link: 'tel:+918797761476',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      info: 'Tamil Nadu, India',
      link: '#',
    },
  ];

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/yourusername', name: 'GitHub' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com/in/yourusername', name: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com/yourusername', name: 'Twitter' },
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <motion.div
          className="section-header"
          data-aos="fade-up"
        >
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Let's work together on your next project
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-container"
            data-aos="fade-right"
          >
            <h3>Let's talk about everything!</h3>
            <p>
              Don't like forms? Send me an email or give me a call. 
              I'm always open to discussing new projects and opportunities.
            </p>

            <div className="contact-info-list">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="contact-icon">{info.icon}</div>
                  <div>
                    <h4>{info.title}</h4>
                    <p>{info.info}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-social">
              <h4>Follow Me</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            data-aos="fade-left"
          >
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="How can I help you?"
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell me about your project..."
              />
            </div>

            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>

      <div className="footer">
        <p>&copy; 2024 Akanksha Priya. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Contact;