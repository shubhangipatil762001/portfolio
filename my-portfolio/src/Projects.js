import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Use of AI in Healthcare",
      desc: "Enter your symptoms and AI suggests possible treatments automatically.",
      link: "https://your-ai-healthcare-demo.com",
      code: "https://github.com/yourusername/ai-healthcare"
    },
    {
      title: "Cable Operator Management System",
      desc: "A web-based system to manage customer subscriptions, billing, and channel packages efficiently.",
      link: "https://your-cable-operator-demo.com",
      code: "https://github.com/yourusername/cable-operator"
    }
  ];

  return (
    <>
      <section id="projects" className="projects-section"></section>
      <section className="projects-section">
        <h2 className="projects-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div key={i} className="project-card">
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <div className="project-buttons">
                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="btn live-btn">
                  Live Demo
                </a>
                <a href={proj.code} target="_blank" rel="noopener noreferrer" className="btn code-btn">
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .projects-section {
          padding: 60px 20px;
          text-align: center;
          background: #e8eff7ff;
          transition: background 0.3s ease, color 0.3s ease;
        }
        .projects-title {
          font-size: 2rem;
          font-weight: bold;
          color: #0ea5e9;
          margin-bottom: 30px;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          max-width: 1000px;
          margin: auto;
        }
        .project-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 6px 18px rgba(2,6,23,0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, color 0.3s ease;
        }
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(2,6,23,0.12);
        }
        .project-card h3 {
          font-size: 1.4rem;
          margin-bottom: 10px;
          color: #0369a1;
        }
        .project-card p {
          font-size: 1rem;
          color: #374151;
          margin-bottom: 15px;
        }
        .project-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
        }
        .btn {
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .live-btn {
          background: #0ea5e9;
          color: white;
        }
        .live-btn:hover {
          background: #0369a1;
        }
        .code-btn {
          background: #f3f4f6;
          color: #374151;
        }
        .code-btn:hover {
          background: #e5e7eb;
        }

        /* Dark Mode */
        body.dark .projects-section {
          background: #1f2937;
        }
        body.dark .projects-title {
          color: #38bdf8;
        }
        body.dark .project-card {
          background: #111827;
        }
        body.dark .project-card h3 {
          color: #38bdf8;
        }
        body.dark .project-card p {
          color: #d1d5db;
        }
        body.dark .live-btn {
          background: #0ea5e9;
          color: white;
        }
        body.dark .code-btn {
          background: #374151;
          color: #e5e7eb;
        }
      `}</style>
    </>
  );
}
