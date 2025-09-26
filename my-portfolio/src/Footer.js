import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="footer-section">
        © 2025 Shubhangi Patil | All Rights Reserved
      </footer>

      <style>{`
        .footer-section {
          text-align: center;
          padding: 20px;
          background: #0ea5e9;
          color: white;
          margin-top: 40px;
          font-weight: 500;
        }
          body.dark .footer-section {
          background: #111827;
          color: #d1d5db;
        }

      `}</style>
    </>
  );
}
