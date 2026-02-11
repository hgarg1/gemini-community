'use client';

import { useState } from 'react';
import { FaSearch, FaFilter, FaGithub, FaExternalLinkAlt, FaCube } from 'react-icons/fa';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  
  const allProjects = [
    { id: 1, title: "El-Elyon Game Engine", category: "3D / Gaming", platform: "Web", tags: ["React", "Three.js"] },
    { id: 2, title: "Antigravity CLI Utils", category: "Tools", platform: "CLI", tags: ["Node.js", "Automation"] },
    { id: 3, title: "Gemini Mobile Assistant", category: "Productivity", platform: "Mobile", tags: ["Flutter", "AI"] },
    { id: 4, title: "Quantum Desktop", category: "Productivity", platform: "Desktop", tags: ["Electron", "React"] },
    { id: 5, title: "Vortex Shader Hub", category: "Graphics", platform: "Web", tags: ["WebGL", "GLSL"] },
    { id: 6, title: "BioSync Mobile", category: "Health", platform: "Mobile", tags: ["SwiftUI", "HealthKit"] },
  ];

  const filteredProjects = filter === 'All' 
    ? allProjects 
    : allProjects.filter(p => p.platform === filter);

  return (
    <div className="container py-5">
      <div className="row mb-5">
        <div className="col-lg-8">
          <h1 className="fw-bold mb-3">Community <span className="text-accent">Projects</span></h1>
          <p className="text-muted">Explore the latest software built with Gemini CLI and Antigravity.</p>
        </div>
        <div className="col-lg-4 d-flex align-items-end">
          <div className="input-group">
            <span className="input-group-text bg-dark border-secondary text-muted"><FaSearch /></span>
            <input type="text" className="form-control bg-dark text-white border-secondary" placeholder="Search projects..." />
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Sidebar Filters */}
        <div className="col-md-3">
          <div className="card border-0 p-3 sticky-top" style={{ top: '100px' }}>
            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
              <FaFilter className="text-accent" /> Filter by Platform
            </h6>
            <div className="list-group list-group-flush bg-transparent">
              {['All', 'Web', 'Desktop', 'Mobile', 'CLI'].map((p) => (
                <button
                  key={p}
                  onClick={() => setFilter(p)}
                  className={`list-group-item list-group-item-action bg-transparent text-white border-0 px-0 ${
                    filter === p ? 'text-accent fw-bold' : ''
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div className="col-md-9">
          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-md-6">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between mb-3">
                      <span className="badge bg-dark text-accent border border-accent">{project.platform}</span>
                      <div className="d-flex gap-2">
                        <FaGithub className="text-muted cursor-pointer" />
                        <FaExternalLinkAlt className="text-muted cursor-pointer" />
                      </div>
                    </div>
                    <h5 className="card-title fw-bold mb-2">{project.title}</h5>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {project.tags.map(tag => (
                        <span key={tag} className="small text-muted bg-dark px-2 py-1 rounded">#{tag}</span>
                      ))}
                    </div>
                    <div className="d-flex align-items-center gap-2 mt-auto">
                      <div className="bg-dark rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                        <FaCube className="text-accent small" />
                      </div>
                      <span className="small text-muted">{project.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
