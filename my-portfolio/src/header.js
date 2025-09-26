// src/components/Navbar.js
import React from "react";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 40px",
      background: "#3b82f6",
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <h2>My Portfolio</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <a href="#home" style={{ color: "black", textDecoration: "none" }}>Home</a>
        <a href="#about" style={{ color: "white", textDecoration: "none" }}>About</a>
        <a href="#skills" style={{ color: "white", textDecoration: "none" }}>Skills</a>
        <a href="#projects" style={{ color: "white", textDecoration: "none" }}>Projects</a>
        <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
