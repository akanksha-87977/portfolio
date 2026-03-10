import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaCode, FaChartLine } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaBrain />,
      title: 'AI Development',
      description: 'Building intelligent systems with machine learning and deep learning to solve complex problems and automate processes.',
    },
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Creating responsive, modern web applications using React, Node.js, and the latest web technologies.',
    },
    {
      icon: <FaChartLine />,
      title: 'Data Analysis',
      description: 'Transforming raw data into actionable insights through advanced analytics and visualization techniques.',
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <motion.div
          className="section-header"
          data-aos="fade-up"
        >
          <h2 className="section-title">What I Do</h2>
          <p className="section-subtitle">
            Specialized services to bring your ideas to life
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              whileHover={{ y: -10 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;