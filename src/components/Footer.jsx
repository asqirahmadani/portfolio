import React from 'react';
import { Github, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-links">
          <a href="mailto:rahmadaniasqi@gmail.com" className="footer-link">
            <Mail size={18} />
            <span>Contact via Email</span>
          </a>
          <a href="https://github.com/asqirahmadani" target="_blank" rel="noopener noreferrer" className="footer-link">
            <Github size={18} />
            <span>GitHub</span>
          </a>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Muhamad Asqi Rahmadani. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
