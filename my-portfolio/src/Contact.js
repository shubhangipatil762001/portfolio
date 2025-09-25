import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Message Sent Successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <section id="contact" className="contact-section"></section>
      <section className="contact-section">
        <h2 className="contact-title">Contact Me</h2>
        <p className="contact-subtitle">Get in touch using the form below 👇</p>

        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="contact-input"/>
          <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="contact-input"/>
          <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} rows="5" required className="contact-textarea"></textarea>
          <button type="submit" className="contact-btn">Send Message</button>
        </form>

        <div className="contact-links">
          <p>Email: <a href="mailto:spatil762001@gmail.com">spatil762001@gmail.com</a></p>
          <p>Mobile: <a href="tel:+917875535002">+91 7875535002</a></p>
        </div>
      </section>

      <style>{`
        .contact-section { padding: 60px 20px; background: #c0cad3ff; text-align: center; }
        .contact-title { font-size: 2rem; font-weight: bold; margin-bottom: 10px; color: #0ea5e9; }
        .contact-subtitle { color: #374151; margin-bottom: 25px; }
        .contact-form { max-width: 500px; margin: 0 auto 30px; display: flex; flex-direction: column; gap: 15px; }
        .contact-input, .contact-textarea { padding: 12px; border-radius: 8px; border: 1px solid #ccc; font-size: 1rem; }
        .contact-btn { padding: 12px; background: #0ea5e9; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: bold; cursor: pointer; transition: 0.3s ease; }
        .contact-btn:hover { background: #0284c7; }
        .contact-links { margin-top: 20px; display: flex; flex-direction: column; gap: 8px; font-size: 1rem; }
        .contact-links a { color: #0ea5e9; text-decoration: none; font-weight: 500; transition: 0.3s ease; }
        .contact-links a:hover { color: #0284c7; }

        /* Dark Mode */
        body.dark .contact-section {
          background: #111827;
          color: #d1d5db;
        }
        body.dark .contact-title {
          color: #38bdf8;
        }
        body.dark .contact-subtitle {
          color: #e5e7eb;
        }
        body.dark .contact-input, 
        body.dark .contact-textarea {
          background: #1f2937;
          color: #e5e7eb;
          border: 1px solid #374151;
        }
        body.dark .contact-btn {
          background: #0ea5e9;
          color: white;
        }
        body.dark .contact-btn:hover {
          background: #0284c7;
        }
        body.dark .contact-links a {
          color: #38bdf8;
        }
        body.dark .contact-links a:hover {
          color: #0ea5e9;
        }
      `}</style>
    </>
  );
}
