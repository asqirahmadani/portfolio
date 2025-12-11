import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Accordion from './Accordion';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        <a 
          href={project.github} 
          target="_blank" 
          rel="noopener noreferrer"
          className="github-link"
        >
          <span>View on GitHub</span>
          <ExternalLink size={16} />
        </a>
      </div>
      
      <p className="project-description">{project.description}</p>
      
      <div className="tech-stack">
        {project.techStack.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>

      <div className="challenges-section">
        <h4 className="section-subtitle">Challenges & Solutions</h4>
        {project.solutions.map((solution, index) => (
          <Accordion key={index} title={solution.title}>
            <p className="solution-description">{solution.description}</p>
            
            {solution.code && (
              <div className="code-block">
                <SyntaxHighlighter 
                  language={solution.language || 'javascript'} 
                  style={atomDark}
                  customStyle={{ borderRadius: '8px', fontSize: '0.85rem' }}
                >
                  {solution.code}
                </SyntaxHighlighter>
              </div>
            )}
            
            <div className="result-box">
              <span className="result-label">Result:</span> {solution.result}
            </div>
          </Accordion>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
