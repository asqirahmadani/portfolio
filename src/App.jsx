import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';
import { projects } from './data/projects'; // Import the project data
import './App.css'; // Minimal or empty
import './index.css'; // Global styles

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        
        <section id="projects" className="section">
          <div className="container">
            <h2 style={{ 
              fontSize: '2rem', 
              marginBottom: '3rem', 
              textAlign: 'center',
              borderBottom: '2px solid var(--border)',
              paddingBottom: '1rem',
              display: 'inline-block'
            }}>
              Featured Projects
            </h2>
            
            <div className="projects-grid">
              {projects.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
