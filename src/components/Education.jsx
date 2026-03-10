import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaUniversity, FaCalendar, FaMapMarkerAlt, FaMedal } from 'react-icons/fa';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="education" id="education" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-number">02.</span>
          <h2 className="section-title">Education</h2>
          <div className="title-line"></div>
        </motion.div>

        <motion.div
          className="education-container"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="education-card-minimal">
            <motion.div
              className="education-icon-container"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <FaUniversity />
            </motion.div>

            <div className="education-details">
              <div className="education-header-minimal">
                <div>
                  <h3>Bachelor of Technology</h3>
                  <p className="education-major">Information Technology</p>
                  <h4>SRM Institute of Science and Technology</h4>
                </div>
                <motion.div
                  className="gpa-badge"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <FaMedal className="medal-icon" />
                  <div className="gpa-content">
                    <span className="gpa-value">9.1</span>
                    <span className="gpa-max">/10</span>
                  </div>
                </motion.div>
              </div>

              <div className="education-meta">
                <span className="meta-item">
                  <FaMapMarkerAlt /> Kattankulathur, Tamil Nadu, India
                </span>
                <span className="meta-item">
                  <FaCalendar /> May 2023 – June 2027
                </span>
              </div>

              <div className="education-highlights">
                <motion.div
                  className="highlight-item"
                  whileHover={{ x: 5 }}
                >
                  <span className="highlight-dot"></span>
                  Maintaining excellent academic performance with 9.1 CGPA
                </motion.div>
                <motion.div
                  className="highlight-item"
                  whileHover={{ x: 5 }}
                >
                  <span className="highlight-dot"></span>
                  Active member of Women in Tech Club
                </motion.div>
                <motion.div
                  className="highlight-item"
                  whileHover={{ x: 5 }}
                >
                  <span className="highlight-dot"></span>
                  Focus on AI/ML and Full-Stack Development
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;