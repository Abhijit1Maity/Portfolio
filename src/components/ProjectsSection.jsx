import React from 'react';
import './ProjectsSection.css';

const ProjectsSection = () => (
  <section className="projects-section" id="projects">
    <h2>Projects</h2>
    <div className="projects-list">
      <div className="project-card">
        <h3>Portfolio Website</h3>
        <p>A modern, responsive portfolio website built with React and Vite.</p>
      </div>
      <div className="project-card">
        <h3>Weather App</h3>
        <p>Real-time weather app using OpenWeatherMap API and React Hooks.</p>
      </div>
      <div className="project-card">
        <h3>Task Manager</h3>
        <p>Productivity app to manage daily tasks, built with React and localStorage.</p>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
