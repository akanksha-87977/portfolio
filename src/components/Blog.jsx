import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaArrowRight } from 'react-icons/fa';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'Getting Started with AI Development',
      excerpt: 'Learn the fundamentals of AI and machine learning to kickstart your journey in artificial intelligence.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600',
      date: 'Dec 15, 2024',
      readTime: '5 min read',
      category: 'AI/ML',
    },
    {
      id: 2,
      title: 'Building Scalable React Applications',
      excerpt: 'Best practices and patterns for creating large-scale React applications that are maintainable and performant.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600',
      date: 'Dec 10, 2024',
      readTime: '7 min read',
      category: 'Web Dev',
    },
    {
      id: 3,
      title: 'The Future of Software Engineering',
      excerpt: 'Exploring emerging technologies and trends that will shape the future of software development.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
      date: 'Dec 5, 2024',
      readTime: '6 min read',
      category: 'Tech',
    },
  ];

  return (
    <section className="blog" id="blog">
      <div className="container">
        <motion.div
          className="section-header"
          data-aos="fade-up"
        >
          <h2 className="section-title">Latest Blog Posts</h2>
          <p className="section-subtitle">
            Thoughts, tutorials, and insights
          </p>
        </motion.div>

        <div className="blog-grid">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              className="blog-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              whileHover={{ y: -10 }}
            >
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span><FaCalendar /> {post.date}</span>
                  <span><FaClock /> {post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#" className="blog-link">
                  Read More <FaArrowRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;