import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: '[$ home]' },
    { id: 'about', label: '[$ about]' },
    { id: 'experience', label: '[$ experience]' },
    { id: 'skills', label: '[$ skills]' },
    { id: 'portfolio', label: '[$ exploits]' },
    { id: 'certifications', label: '[$ certs]' },
    { id: 'blogs', label: '[$ blog]' },
    { id: 'contact', label: '[$ contact]' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActive(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1.5rem',
      background: scrolled ? 'rgba(0, 0, 0, 0.95)' : 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(12px)',
      padding: '0.8rem 2rem',
      marginBottom: '3rem',
      borderBottom: '2px solid #ff1100',
      borderTop: '1px solid #00ffc3',
      boxShadow: scrolled ? '0 0 20px rgba(0, 255, 195, 0.3)' : 'none',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        fontSize: '1.9rem',
        fontWeight: 800,
        fontFamily: "'Share Tech Mono', monospace",
        background: 'linear-gradient(135deg, #ff1100, #00ffc3)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent'
      }}>
        <i className="fas fa-skull-crossbones"></i> 0xRUDRA
      </div>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            style={{
              color: active === item.id ? '#00ffc3' : '#b3ffec',
              textDecoration: 'none',
              fontWeight: 500,
              fontFamily: 'monospace',
              transition: '0.3s',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              textShadow: active === item.id ? '0 0 8px #ff1100' : 'none'
            }}
            onMouseEnter={(e) => e.target.style.color = '#ff1100'}
            onMouseLeave={(e) => e.target.style.color = active === item.id ? '#00ffc3' : '#b3ffec'}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;