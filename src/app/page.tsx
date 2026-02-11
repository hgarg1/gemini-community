import { FaGithub, FaCode, FaCube, FaExternalLinkAlt } from "react-icons/fa";

export default function Home() {
  const featuredProjects = [
    {
      id: 1,
      title: "El-Elyon Game Engine",
      description: "A high-end 3D stack powered by react-three/fiber with living background effects.",
      category: "3D / Gaming",
      platform: "Web",
    },
    {
      id: 2,
      title: "Antigravity CLI Utils",
      description: "Essential automation scripts for Antigravity-based workflows.",
      category: "Tools",
      platform: "CLI",
    },
    {
      id: 3,
      title: "Gemini Mobile Assistant",
      description: "A cross-platform mobile app interface for Gemini CLI interactions.",
      category: "Productivity",
      platform: "Mobile",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-5 text-center bg-dark bg-gradient">
        <div className="container py-5">
          <h1 className="display-4 fw-bold mb-3">The Gemini & Antigravity <span className="text-accent">Universe</span></h1>
          <p className="lead text-secondary mb-4 mx-auto" style={{ maxWidth: '700px' }}>
            A community hub to link, upload, and showcase your software. 
            From CLI tools to 3D engines, share what you've built with the power of Gemini.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-accent btn-lg px-4">Browse Projects</button>
            <button className="btn btn-outline-light btn-lg px-4">Submit Yours</button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold m-0">Featured Projects</h2>
            <a href="/projects" className="text-accent text-decoration-none">View all &rarr;</a>
          </div>

          <div className="row g-4">
            {featuredProjects.map((project) => (
              <div key={project.id} className="col-md-4">
                <div className="card h-100 shadow-sm border-0 transition-transform">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between mb-3">
                      <span className="badge bg-dark text-accent border border-accent">{project.platform}</span>
                      <div className="d-flex gap-2">
                        <FaGithub className="text-muted cursor-pointer" />
                        <FaExternalLinkAlt className="text-muted cursor-pointer" />
                      </div>
                    </div>
                    <h5 className="card-title fw-bold mb-2">{project.title}</h5>
                    <p className="card-text text-secondary small mb-4">{project.description}</p>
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
      </section>

      {/* Stats / Call to Action */}
      <section className="py-5 bg-dark border-top border-bottom border-secondary">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4">
              <h3 className="fw-bold text-accent">120+</h3>
              <p className="text-muted">Projects Linked</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold text-accent">45</h3>
              <p className="text-muted">Desktop Binaries</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold text-accent">15</h3>
              <p className="text-muted">Mobile Apps</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}