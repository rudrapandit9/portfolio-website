import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      textAlign: 'center',
      padding: '2rem',
      borderTop: '1px solid #ff1100',
      fontFamily: 'monospace',
      marginTop: '3rem'
    }}>
      <p>
        © {currentYear} Rudra Pandit | Huawei Engineer | Red Team Ops | 
        <i className="fas fa-shield-haltered" style={{ margin: '0 0.5rem' }}></i> 
        "Trust, but verify — then encrypt."
      </p>
      <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
        <i className="fas fa-terminal"></i> Secure by design • Defend by default
      </p>
    </footer>
  );
};

export default Footer;