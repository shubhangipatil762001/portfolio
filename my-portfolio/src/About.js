import React from "react";

export default function About() {
  return (
    <>
      <section id="about" className="about-section">
        <div className="about-container">
          {/* Left: Image */}
          <div className="about-img-container">
            <img src="/sp2.jpeg" alt="Shubhangi Patil" className="about-img" />
          </div>

          {/* Right: Text */}
          <div className="about-text-container">
            <h2 className="about-title">About Me</h2>
            <p className="about-text">
              <span style={{ fontWeight: "600", fontSize: "1.2rem" }}>
                Hi, I'm a passionate{" "}
                <span style={{ color: "#4f46e5" }}>Web Developer</span>
              </span>{" "}
              who loves building{" "}
              <span style={{ fontStyle: "italic" }}>clean, responsive,</span> and
              user-friendly websites using{" "}
              <span style={{ color: "#4f46e5" }}>React</span> and modern
              JavaScript.
              <br />
              <br />
              <span style={{ fontWeight: "500" }}>
                My goal is to create impactful digital experiences that help
                businesses and individuals succeed online.
              </span>
              <br />
              <br />
              I enjoy turning complex problems into{" "}
              <span style={{ textDecoration: "underline" }}>
                simple, beautiful, and intuitive designs
              </span>
              . Always eager to learn new technologies, I strive to improve my
              skills and deliver high-quality solutions.{" "}
              <span style={{ fontSize: "1.2rem" }}>🚀</span>
            </p>
          </div>
        </div>
      </section>

      <style>{`
        .about-section {
          padding: 60px 20px;
          background: #d5dee7ff;
        }
        .about-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1000px;
          margin: auto;
          gap: 50px;
        }
        .about-text-container {
          flex: 2;
          text-align: left;
        }
        .about-title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #0ea5e9;
        }
        .about-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #25334bff;
        }
        .about-img-container {
          flex: 1;
          display: flex;
          justify-content: flex-start; /* आता left side */
        }
        .about-img {
          width: 280px;
          height: 280px;
          object-fit: cover;
          border-radius: 50%;
          border: 5px solid #328fc5ff;
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .about-img:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(0,0,0,0.4);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .about-container {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }
          .about-text-container {
            text-align: center;
          }
          .about-img {
            width: 200px;
            height: 200px;
          }
        }

        body.dark .about-section {
          background: #111827;
         }
        body.dark .about-title {
         color: #38bdf8;
         }
        body.dark .about-text {
         color: #d1d5db;
         }

      `}</style>
    </>
  );
}
