import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Atelier - AI Virtual Try-On',
      category: 'ai',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600',
      description: 'AI-powered e-commerce platform with virtual try-on technology',
      tech: ['React', 'Node.js', 'TensorFlow', 'MongoDB'],
      github: 'https://github.com/yourusername',
      live: 'https://demo.com',
    },
    {
      id: 2,
      title: 'MindCare Pro',
      category: 'ai',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600',
      description: 'Mental health monitoring device with AI emotion analysis',
      tech: ['Python', 'IoT', 'ML', 'React'],
      github: 'https://github.com/yourusername',
      live: '',
    },
    {
      id: 3,
      title: '21X Mastery App',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600',
      description: 'Learn any skill in 21 days - Buy and sell skills platform',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/yourusername',
      live: 'https://demo.com',
    },
    {
      id: 4,
      title: 'Exam Prep Platform',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
      description: 'Educational platform for competitive exam preparation',
      tech: ['React', 'CSS3', 'JavaScript'],
      github: 'https://github.com/yourusername',
      live: 'https://demo.com',
    },
    {
      id: 5,
      title: 'Amazon Clone',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600',
      description: 'E-commerce interface with core Amazon features',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/yourusername',
      live: 'https://demo.com',
    },
    {
      id: 6,
      title: 'UI/UX Portfolio',
      category: 'design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600',
      description: 'Collection of UI/UX design projects and prototypes',
      tech: ['Figma', 'Adobe XD', 'Prototyping'],
      github: '',
      live: 'https://behance.net/yourusername',
    },
  ];

  const categories = ['all', 'ai', 'web', 'design'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <motion.div
          className="section-header"
          data-aos="fade-up"
        >
          <h2 className="section-title">My Portfolio</h2>
          <p className="section-subtitle">
            Recent projects I've worked on
          </p>
        </motion.div>

        <div className="portfolio-filters" data-aos="fade-up">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="portfolio-card"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="portfolio-image">
                  <img src={project.image} alt={project.title} />
                  <div className="portfolio-overlay">
                    <div className="portfolio-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <FaGithub />
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <FaExternalLinkAlt />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="portfolio-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i}>{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;