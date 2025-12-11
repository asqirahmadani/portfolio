import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section className="section hero">
      <div className="container hero-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="hero-content"
        >
          <h2 className="greeting">Hello, I'm</h2>
          <h1 className="name">Muhamad Asqi Rahmadani.</h1>
          <h3 className="profession">Backend Developer</h3>
          <p className="tagline">
            Backend Developer focusing on <span className="highlight">scalable systems</span>, 
            <span className="highlight"> high-performance APIs</span>, and 
            <span className="highlight"> microservices architecture</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
