import { Github, Linkedin, Mail } from 'lucide-react';
import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          ASQI<span className="dot">.</span>
        </div>
        <div className="socials">
          <a href="https://github.com/asqirahmadani" target="_blank" rel="noopener noreferrer" className="social-link">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/muhamad-asqi-rahmadani/" target="_blank" rel="noopener noreferrer" className="social-link">
            <Linkedin size={20} />
          </a>
          <a href="mailto:rahmadaniasqi@gmail.com" className="social-link">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
