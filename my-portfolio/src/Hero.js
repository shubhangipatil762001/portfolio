import React from "react";
import { HiOutlineHand } from "react-icons/hi"; 

export default function Hero() {
  return (
    <>
      <section id="home" className="hero-section">
        <div className="hero-text-container">
          <h3 className="hero-subtitle">
            <HiOutlineHand className="hand-icon" /> Hi, I'm
          </h3>
          <h1 className="hero-title"><span>Shubhangi Patil</span></h1>
          <h4 className="hero-profession">🌐 Frontend / 👨‍💻 Fullstack Developer</h4>
          <p className="hero-text">
            I design and develop scalable web applications with React, Node, and Firebase — 
            turning ideas into impactful digital solutions.
          </p><br/>
          <div className="hero-btn-container">
            <a href="/spresume.pdf" download className="hero-btn">📄 Download Resume</a>
          </div>
        </div>
        <div className="hero-img-container">
          <img src="/sp2.jpeg" alt="Shubhangi Patil" className="hero-img"/>
        </div>
      </section>

      <style>{`
        .hero-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 90vh;
          text-align: left;
          background: #f3f4f6;
          padding: 40px 80px;
          transition: background 0.3s ease, color 0.3s ease;
        }

        /* Text side */
        .hero-text-container {
          flex: 1;
        }

        .hero-subtitle {
          font-size: 2.5rem;
          margin-bottom: 12px;
          color: #374151;
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
        }

        .hand-icon {
          color: #f59e0b;
          font-size: 2.2rem;
        }

        .hero-title span {
          color: #0ea5e9;
          font-size: 3.5rem; 
          font-weight: bold;
        }

        .hero-profession {
          font-size: 1.5rem;
          margin: 8px 0;
          color: #1e293b;
          font-weight: 500;
        }

        .hero-text {
          margin-top: 15px;
          font-size: 1rem; 
          color: #4b5563;
        }

        /* Button */
        .hero-btn-container {
          margin-top: 20px;
        }
        .hero-btn {
          padding: 12px 25px;
          background: #0ea5e9;
          color: white;
          font-weight: 600;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.3s ease, transform 0.3s ease;
        }
        .hero-btn:hover {
          background: #0284c7;
          transform: scale(1.05);
        }

        /* Image side */
        .hero-img-container {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .hero-img {
          width: 280px;
          height: 280px;
          object-fit: cover;
          border-radius: 50%;
          border: 5px solid #328fc5ff;
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease;
        }

        .hero-img:hover {
          transform: scale(1.08);
          box-shadow: 0 10px 25px rgba(0,0,0,0.4);
        }

        /* Dark Mode */
        body.dark .hero-section {
          background: #1f2937;
        }
        body.dark .hero-subtitle {
          color: #f3f4f6;
        }
        body.dark .hero-title span {
          color: #38bdf8;
        }
        body.dark .hero-profession {
          color: #e5e7eb;
        }
        body.dark .hero-text {
          color: #d1d5db;
        }
        body.dark .hero-btn {
          background: #0ea5e9;
          color: white;
        }
        body.dark .hero-btn:hover {
          background: #0284c7;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hero-section {
            flex-direction: column;
            text-align: center;
            padding: 30px 20px;
          }
          .hero-text-container {
            margin-bottom: 20px;
          }
          .hero-title span {
            font-size: 3rem;
          }
          .hero-subtitle {
            font-size: 1.8rem;
          }
          .hero-profession {
            font-size: 1.2rem;
          }
          .hero-text {
            font-size: 1.2rem;
          }
          .hero-img {
            width: 200px;
            height: 200px;
          }
        }    
           
      `}</style>
    </>
  );
}
