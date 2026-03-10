import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    { name: 'React & Node.js', level: 90 },
    { name: 'Python & AI/ML', level: 85 },
    { name: 'MongoDB & SQL', level: 85 },
    { name: 'UI/UX Design', level: 80 },
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-image"
            data-aos="fade-right"
          >
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500" 
              alt="Akanksha Priya" 
            />
            <div className="about-image-overlay"></div>
          </motion.div>

          <motion.div
            className="about-content"
            data-aos="fade-left"
          >
            <h2 className="section-title">About Me</h2>
            <p className="about-text">
              I'm a passionate Full-Stack Developer and AI enthusiast currently pursuing 
              B.Tech in Information Technology at SRM Institute of Science and Technology 
              with a CGPA of 9.1/10.
            </p>
            <p className="about-text">
              With experience in building AI-powered applications, e-commerce platforms, 
              and mental health monitoring systems, I combine technical expertise with 
              creative problem-solving to deliver impactful solutions.
            </p>

            <div className="skills-container">
              <h3 className="skills-title">My Skills</h3>
              {skills.map((skill, index) => (
                <div key={index} className="skill-item" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="about-stats">
              <div className="stat-item">
                <h3>9.1</h3>
                <p>CGPA/10</p>
              </div>
              <div className="stat-item">
                <h3>6+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-item">
                <h3>5+</h3>
                <p>Certifications</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;