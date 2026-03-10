import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [filter, setFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Atelier – AI Virtual Try-On',
      category: 'full-stack',
      description: 'Full-stack e-commerce platform with real-time AI-based virtual dress try-on, improving online purchase confidence through advanced computer vision.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'TensorFlow', 'AI/ML'],
      github: 'https://github.com/yourusername/atelier',
      live: 'https://atelier-demo.com',
      featured: true,
    },
    {
      id: 2,
      title: 'MindCare Pro',
      category: 'ai',
      description: 'Smart mental-health monitoring device integrating ML, sensors, and real-time emotion analysis. Privacy-focused offline AI system. (Patent Project)',
      tech: ['Python', 'TensorFlow', 'IoT', 'React', 'Raspberry Pi'],
      github: 'https://github.com/yourusername/mindcare-pro',
      live: '',
      featured: true,
    },
    {
      id: 3,
      title: '21X Mastery App',
      category: 'full-stack',
      description: 'Innovative learning platform where users can learn any skill in 21 days and monetize their expertise by teaching others.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
      github: 'https://github.com/yourusername/21x-mastery',
      live: 'https://21x-mastery.com',
      featured: true,
    },
    {
      id: 4,
      title: 'Competitive Exam Platform',
      category: 'frontend',
      description: 'Educational platform with structured content, responsive layouts, and improved user navigation for exam preparation.',
      tech: ['React.js', 'CSS3', 'JavaScript', 'Material-UI'],
      github: 'https://github.com/yourusername/exam-prep',
      live: 'https://exam-prep-demo.com',
      featured: false,
    },
    {
      id: 5,
      title: 'Amazon Clone',
      category: 'frontend',
      description: 'Responsive e-commerce interface replicating core Amazon UI with cart functionality and product filtering.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
      github: 'https://github.com/yourusername/amazon-clone',
      live: 'https://amazon-clone-demo.com',
      featured: false,
    },
    {
      id: 6,
      title: 'UI/UX Design Portfolio',
      category: 'design',
      description: 'Collection of wireframes, prototypes, and user flows focusing on usability, accessibility, and modern design principles.',
      tech: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      github: '',
      live: 'https://behance.net/yourusername',
      featured: false,
    },
  ];

  const categories = [
    { name: 'All Projects', value: 'all' },
    { name: 'Full Stack', value: 'full-stack' },
    { name: 'AI/ML', value: 'ai' },
    { name: 'Frontend', value: 'frontend' },
    { name: 'Design', value: 'design' },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-number">03.</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-line"></div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="project-filters-minimal"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.value}
              className={`filter-btn-minimal ${filter === category.value ? 'active' : ''}`}
              onClick={() => setFilter(category.value)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="projects-container-minimal">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`project-card-minimal ${project.featured ? 'featured' : ''}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                whileHover={{ y: -10 }}
              >
                <div className="project-card-inner">
                  {/* Header */}
                  <div className="project-card-header">
                    <motion.div 
                      className="project-folder-icon"
                      animate={{ rotate: hoveredProject === project.id ? 20 : 0 }}
                    >
                      <FaFolder />
                    </motion.div>
                    <div className="project-links-minimal">
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, rotate: 5 }}
                        >
                          <FaGithub />
                        </motion.a>
                      )}
                      {project.live && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, rotate: 5 }}
                        >
                          <FaExternalLinkAlt />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="project-card-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  {/* Footer */}
                  <div className="project-card-footer">
                    <div className="project-tech-minimal">
                      {project.tech.slice(0, 4).map((tech, i) => (
                        <motion.span
                          key={i}
                          className="tech-badge-minimal"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + i * 0.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="tech-badge-minimal">+{project.tech.length - 4}</span>
                      )}
                    </div>
                  </div>
                </div>

                {project.featured && (
                  <div className="featured-badge">
                    <span>Featured</span>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;