import React from 'react';

const Hero = () => {
  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    const portfolio = document.getElementById('portfolio');
    if (portfolio) portfolio.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="fade-up" style={{ animationDelay: '0.1s' }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '2rem',
        marginBottom: '3rem',
        background: 'rgba(0, 0, 0, 0.5)',
        padding: '1.2rem',
        border: '1px dashed #ff1100'
      }}>
        <div>
          <span style={{
            background: 'rgba(255, 17, 0, 0.2)',
            display: 'inline-block',
            padding: '0.4rem 1rem',
            borderRadius: '4px',
            fontSize: '0.85rem',
            margin: '1rem 0',
            borderLeft: '3px solid #00ffc3',
            fontFamily: 'monospace'
          }}>
            <i className="fas fa-terminal"></i> root@rudra:~# whoami
          </span>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 800,
            fontFamily: "'Share Tech Mono', monospace"
          }}>
            Rudra <span className="glitch-text" style={{ color: '#ff1100', textShadow: '0 0 8px #ff1100' }}>Pandit</span><br />
            Network & Cyber <span style={{ color: '#00ffc3', textShadow: '0 0 8px #00ffc3' }}>Sentinel</span>
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '550px', marginTop: '1rem' }}>
            Computer Engineering student (China) | Network Administrator @ Huawei | 
            Penetration Tester | Red/Blue Mindset — Securing the digital frontier.
          </p>
          <div style={{ display: 'flex', gap: '1.2rem', marginTop: '2rem' }}>
            <button
              onClick={scrollToContact}
              style={{
                padding: '0.9rem 2rem',
                borderRadius: '0px',
                fontWeight: 600,
                background: '#ff1100',
                color: '#000',
                boxShadow: '0 0 12px #ff1100',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'monospace',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#ff4433';
                e.target.style.boxShadow = '0 0 22px #ff1100';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#ff1100';
                e.target.style.boxShadow = '0 0 12px #ff1100';
              }}
            >
              <i className="fas fa-plug"></i> $ connect --secure
            </button>
            <button
              onClick={scrollToPortfolio}
              style={{
                padding: '0.9rem 2rem',
                borderRadius: '0px',
                fontWeight: 600,
                border: '1.5px solid #00ffc3',
                color: '#00ffc3',
                background: 'transparent',
                cursor: 'pointer',
                fontFamily: 'monospace',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(0, 255, 195, 0.15)';
                e.target.style.boxShadow = '0 0 12px #00ffc3';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.boxShadow = 'none';
              }}
            >
              <i className="fas fa-flag-checkered"></i> $ view_arsenal
            </button>
          </div>
        </div>
        <div style={{ fontSize: '4.5rem', filter: 'drop-shadow(0 0 18px #ff1100)' }}>
          <i className="fas fa-fingerprint"></i>
          <i className="fas fa-shield-haltered" style={{ marginLeft: '8px' }}></i>
        </div>
      </div>
    </section>
  );
};

export default Hero;