import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaCalendar } from 'react-icons/fa';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const experiences = [
    {
      title: 'AI Development Intern',
      company: 'Startup Company',
      duration: '1 Month',
      period: '2024',
      type: 'Internship',
      description: 'Worked on cutting-edge AI/ML technologies, contributing to real-world applications and gaining hands-on experience with machine learning frameworks.',
      skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis'],
    },
    {
      title: 'UI/UX Design Intern',
      company: 'Design Agency',
      duration: '2 Months',
      period: '2024',
      type: 'Internship',
      description: 'Designed user-centric interfaces, created wireframes and prototypes, and conducted user research to improve product usability.',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    },
  ];

  const certifications = [
    {
      title: 'Software Engineering Job Simulation',
      issuer: 'JPMorgan Chase & Co. (Forage)',
      date: '2024',
      description: 'Kotlin development, REST API integration, backend architecture',
    },
    {
      title: 'OCI AI Foundations Associate',
      issuer: 'Oracle University',
      date: '2024',
      description: 'Cloud infrastructure, AI/ML concepts, enterprise AI applications',
    },
    {
      title: 'Flipkart Runway Season 5',
      issuer: 'Flipkart',
      date: '2024',
      description: 'Technical and aptitude challenges, competitive coding',
    },
    {
      title: 'Machine Learning in Material Science',
      issuer: 'IIT Madras',
      date: 'March 2024',
      description: 'Workshop completion certificate',
    },
    {
      title: 'Women in Tech Club Lead',
      issuer: 'SRM University',
      date: '2024',
      description: 'Certificate of appreciation for event volunteering',
    },
  ];

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-number">05.</span>
          <h2 className="section-title">Experience & Certifications</h2>
          <div className="title-line"></div>
        </motion.div>

        {/* Experience Timeline */}
        <div className="experience-section">
          <motion.h3
            className="subsection-title"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Work Experience
          </motion.h3>

          <div className="timeline-minimal">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="timeline-item-minimal"
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                whileHover={{ x: 10 }}
              >
                <div className="timeline-marker">
                  <motion.div
                    className="timeline-dot"
                    whileHover={{ scale: 1.5 }}
                  />
                </div>

                <div className="timeline-content-minimal">
                  <div className="timeline-header-minimal">
                    <div>
                      <span className="timeline-badge">{exp.type}</span>
                      <h4>{exp.title}</h4>
                      <p className="company">{exp.company}</p>
                    </div>
                    <div className="timeline-meta-minimal">
                      <FaCalendar />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <p className="timeline-description">{exp.description}</p>

                  <div className="timeline-skills">
                    {exp.skills.map((skill, i) => (
                      <span key={i} className="timeline-skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="certifications-section">
          <motion.h3
            className="subsection-title"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Certifications & Achievements
          </motion.h3>

          <div className="certifications-grid-minimal">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="cert-card-minimal"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="cert-header-minimal">
                  <h4>{cert.title}</h4>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-description">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;