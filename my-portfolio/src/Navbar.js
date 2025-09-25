import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  // Body class toggle for dark/light mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <nav className="navbar">
        <div className="container nav-inner">
          <h2 className="brand">My Portfolio</h2>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Dark Mode Toggle */}
          <button className="mode-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </nav>

      <style>{`
        html {
          scroll-behavior: smooth;
        }

        .navbar {
          background: #0ea5e9;
          color: white;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .brand {
          font-size: 1.8rem;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .nav-links {
          display: flex;
          gap: 20px;
        }

        .nav-links a {
          color: white;
          text-decoration: none;
          font-size: 1.1rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .nav-links a:hover {
          color: #fcd34d;
          transform: scale(1.1);
        }

        .mode-toggle {
          margin-left: 20px;
          padding: 6px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: 500;
          transition: background 0.3s ease, color 0.3s ease;
        }

        /* Light Mode */
        body.light .mode-toggle {
          background: white;
          color: #0ea5e9;
        }

        /* Dark Mode */
        body.dark .mode-toggle {
          background: #1f2937;
          color: #f3f4f6;
        }

        @media (max-width: 768px) {
          .nav-links {
            flex-direction: column;
            gap: 12px;
            background: #0284c7;
            position: absolute;
            top: 60px;
            right: 0;
            padding: 15px;
            border-radius: 0 0 8px 8px;
          }
        }
      `}</style>
    </>
  );
}
