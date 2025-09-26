import React from "react";

export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Bootstrap",
    "Firebase",
    "GitHub"
  ];

  // 3D tilt effect function
  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X inside card
    const y = e.clientY - rect.top;  // mouse Y inside card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10; // max 10deg
    const rotateY = ((x - centerX) / centerX) * 10;
    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <>

      <section id="skills" className="skills-section">
        <div className="skills-container">
          <h2 className="skills-title">My Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="skill-card"
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={handleMouseLeave}
              >
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .skills-section {
          padding: 80px 20px;
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          text-align: center;
        }
        .skills-container {
          max-width: 1000px;
          margin: auto;
        }
        .skills-title {
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 50px;
          color: #0ea5e9;
          text-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 25px;
        }
        .skill-card {
          background: white;
          border-radius: 15px;
          padding: 25px;
          font-size: 1.2rem;
          font-weight: 600;
          color: #0369a1;
          border: 2px solid transparent;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          transition: transform 0.2s ease, box-shadow 0.3s ease, border 0.3s ease, background 0.3s ease;
          cursor: pointer;
          perspective: 1000px;
        }
        .skill-card:hover {
          border: 2px solid #0ea5e9;
          box-shadow: 0 12px 30px rgba(14,165,233,0.3);
          background: linear-gradient(135deg, #0ea5e9, #38bdf8);
          color: white;
        }
        .skill-card span {
          display: block;
          transition: color 0.3s ease;
        }
        .skill-card:hover span {
          color: white;
        }


         body.dark .skills-section {
           background: linear-gradient(135deg, #111827, #1f2937);
        }
            body.dark .skills-title {
            color: #38bdf8;
             text-shadow: none;
        }
           body.dark .skill-card {
           background: #1e293b;
           color: #38bdf8; 
           border: 2px solid #0ea5e9;
        }
           body.dark .skill-card:hover {
          background: linear-gradient(135deg, #0ea5e9, #38bdf8);
          color: white;
     }
 
      `}</style>
    </>
  );
}
