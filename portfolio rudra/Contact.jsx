import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Secure: In production, send to backend API
    console.log('Secure message sent:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleContact = (type) => {
    if (type === 'linkedin') {
      alert("🔗 linkedin.com/in/rudra-pandit — Huawei Network Security Engineer, Ethical Hacker, CCNA/CCNP enthusiast.");
    } else if (type === 'email') {
      alert("📧 rudra.pandit@huawei-engineer.cn | PGP fingerprint: 3A2F 8C11 D9B4 — Open for senior opportunities & global cyber collab.");
    } else if (type === 'github') {
      alert("🐙 github.com/rudra-pandit — Check out my security tools & CTF writeups.");
    }
  };

  return (
    <section id="contact">
      <h2 className="section-title">
        <i className="fas fa-address-card"></i> // ENCRYPTED CHANNEL
      </h2>
      <div style={{
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(12px)',
        padding: '2rem',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #00ffc3'
      }}>
        <div>
          <h3><i className="fas fa-mug-hot"></i> Let's secure the stack together</h3>
          <p style={{ marginTop: '0.5rem' }}>📍 Shenzhen, China / Rotterdam opportunities | Open for global collab & Red team roles</p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem' }}>
            <button onClick={() => handleContact('linkedin')} style={{ background: 'none', border: 'none', fontSize: '2rem', color: '#e0ffe6', cursor: 'pointer', transition: '0.2s' }}>
              <i className="fab fa-linkedin"></i>
            </button>
            <button onClick={() => handleContact('email')} style={{ background: 'none', border: 'none', fontSize: '2rem', color: '#e0ffe6', cursor: 'pointer', transition: '0.2s' }}>
              <i className="fas fa-envelope"></i>
            </button>
            <button onClick={() => handleContact('github')} style={{ background: 'none', border: 'none', fontSize: '2rem', color: '#e0ffe6', cursor: 'pointer', transition: '0.2s' }}>
              <i className="fab fa-github"></i>
            </button>
          </div>
        </div>
        <div>
          <i className="fas fa-qrcode" style={{ fontSize: '3rem' }}></i>
          <span style={{ color: '#00ffc3', marginLeft: '0.5rem' }}>PGP: 0xRUDRA#SECURE</span>
        </div>
      </div>

      {/* Secure Contact Form */}
      <div style={{
        marginTop: '2rem',
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(12px)',
        padding: '2rem',
        border: '1px solid #ff1100'
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#00ffc3' }}>Send Encrypted Message</h3>
        {submitted && (
          <div style={{
            background: 'rgba(0, 255, 195, 0.2)',
            padding: '0.5rem',
            marginBottom: '1rem',
            borderLeft: '3px solid #00ffc3'
          }}>
            ✓ Message sent securely. I'll reply with PGP.
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="text"
              name="name"
              placeholder="Name / Alias"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                background: '#1a1a1a',
                border: '1px solid #ff1100',
                color: '#b3ffec',
                fontFamily: 'monospace'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="email"
              name="email"
              placeholder="Email / PGP Key"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                background: '#1a1a1a',
                border: '1px solid #ff1100',
                color: '#b3ffec',
                fontFamily: 'monospace'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <textarea
              name="message"
              placeholder="Your encrypted message..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                background: '#1a1a1a',
                border: '1px solid #ff1100',
                color: '#b3ffec',
                fontFamily: 'monospace'
              }}
            ></textarea>
          </div>
          <button
            type="submit"
            style={{
              padding: '0.8rem 2rem',
              background: '#ff1100',
              color: '#000',
              border: 'none',
              fontFamily: 'monospace',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: '0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#00ffc3';
              e.target.style.color = '#000';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#ff1100';
              e.target.style.color = '#000';
            }}
          >
            <i className="fas fa-lock"></i> Send Secure Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;