import React from 'react';

const Certifications = () => {
  const certs = [
    { name: 'CCNA (Cisco Certified Network Associate)', issuer: 'Cisco', year: '2023', icon: 'fa-certificate' },
    { name: 'CCNP Enterprise (In Progress)', issuer: 'Cisco', year: '2024', icon: 'fa-chart-line' },
    { name: 'HCIA (Huawei Certified ICT Associate)', issuer: 'Huawei', year: '2023', icon: 'fa-cloud' },
    { name: 'CompTIA Security+', issuer: 'CompTIA', year: '2023', icon: 'fa-shield-alt' },
    { name: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council', year: '2024', icon: 'fa-user-secret' },
    { name: 'TryHackMe - Top 5%', issuer: 'TryHackMe', year: '2024', icon: 'fa-trophy' }
  ];

  return (
    <section id="certifications">
      <h2 className="section-title">
        <i className="fas fa-certificate"></i> // SECURITY CREDENTIALS
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem'
      }}>
        {certs.map((cert, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(8px)',
              padding: '1.5rem',
              border: '1px solid #00ffc3',
              transition: '0.3s',
              textAlign: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#ff1100';
              e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 17, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#00ffc3';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <i className={`fas ${cert.icon}`} style={{ fontSize: '2.5rem', color: '#ff1100', marginBottom: '1rem', display: 'block' }}></i>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{cert.name}</h3>
            <p style={{ color: '#00ffc3' }}>{cert.issuer} • {cert.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;