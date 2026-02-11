'use client';

import { useState } from 'react';
import { FaUpload, FaLink, FaMobileAlt, FaDesktop, FaGlobe } from 'react-icons/fa';

export default function UploadPage() {
  const [platform, setPlatform] = useState('web');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    githubUrl: '',
    demoUrl: '',
    category: 'Productivity',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Project submitted for review (Prototype)!');
    console.log({ platform, ...formData });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow p-4 border-accent border-top-4">
            <h2 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <FaUpload className="text-accent" />
              Submit Your Creation
            </h2>
            
            <form onSubmit={handleSubmit}>
              {/* Platform Selector */}
              <div className="mb-4">
                <label className="form-label fw-bold">Target Platform</label>
                <div className="row g-2">
                  {[
                    { id: 'web', icon: <FaGlobe />, label: 'Web App' },
                    { id: 'desktop', icon: <FaDesktop />, label: 'Desktop App' },
                    { id: 'mobile', icon: <FaMobileAlt />, label: 'Mobile App' },
                    { id: 'cli', icon: <FaCode />, label: 'CLI Tool' },
                  ].map((p) => (
                    <div className="col-3" key={p.id}>
                      <button
                        type="button"
                        className={`btn w-100 py-3 d-flex flex-column align-items-center gap-2 border-2 ${
                          platform === p.id ? 'btn-accent' : 'btn-outline-secondary text-white'
                        }`}
                        onClick={() => setPlatform(p.id)}
                      >
                        {p.icon}
                        <span className="small fw-bold">{p.label}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Basic Info */}
              <div className="mb-3">
                <label className="form-label">Project Title</label>
                <input
                  type="text"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="e.g. My Awesome Gemini Project"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description (Markdown Supported)</label>
                <textarea
                  className="form-control bg-dark text-white border-secondary"
                  rows={4}
                  placeholder="Tell the community what this does..."
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>

              {/* Specific Links based on platform */}
              <div className="row mb-4">
                <div className="col-md-6 mb-3 mb-md-0">
                  <label className="form-label">GitHub/Source Repository</label>
                  <div className="input-group">
                    <span className="input-group-text bg-dark border-secondary text-muted"><FaLink /></span>
                    <input
                      type="url"
                      className="form-control bg-dark text-white border-secondary"
                      placeholder="https://github.com/..."
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label">
                    {platform === 'web' ? 'Live Demo URL' : platform === 'cli' ? 'Documentation URL' : 'Website/Store URL'}
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-dark border-secondary text-muted"><FaGlobe /></span>
                    <input
                      type="url"
                      className="form-control bg-dark text-white border-secondary"
                      placeholder="https://..."
                      value={formData.demoUrl}
                      onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Attachments Section */}
              {(platform === 'desktop' || platform === 'mobile' || platform === 'cli') && (
                <div className="mb-4 p-3 border border-secondary border-dashed rounded bg-opacity-10 bg-accent">
                  <label className="form-label fw-bold d-block">
                    <FaUpload className="me-2" />
                    Attach {platform === 'desktop' ? 'Binary (.exe, .dmg)' : platform === 'mobile' ? 'Build (.apk, .ipa)' : 'Zip/Tarball'}
                  </label>
                  <input type="file" className="form-control bg-transparent text-white border-secondary" />
                  <p className="form-text text-muted small mt-1">Maximum file size: 50MB for prototype.</p>
                </div>
              )}

              <button type="submit" className="btn btn-accent btn-lg w-100 py-3 fw-bold">
                Publish Project to Community
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaCode(props: any) {
  return (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 640 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10.1 14.9-8.2l61 17.7c6.4 1.8 10.1 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.6L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.5 12.5 4.2 17-.6zm331.1-6.1l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L496 105.5c-4.9-4.5-12.5-4.2-17 .6l-43.5 46.4c-4.6 4.9-4.3 12.7.8 17.2L527 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.8 12.1 5.1 17 .6z"></path>
    </svg>
  );
}
