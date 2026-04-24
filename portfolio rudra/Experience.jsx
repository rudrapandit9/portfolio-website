import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Network Administrator & Cyber Security Engineer',
      company: 'Huawei Technologies, China',
      period: '2023 - Present',
      description: [
        'Managing enterprise network infrastructure with 250+ nodes across global segments',
        'Implementing IDS/IPS rules and firewall policies for threat prevention',
        'Conducting regular vulnerability assessments using Nmap and Wireshark',
        'Hardening Huawei CloudEngine & AR series routers against emerging threats'
      ]
    },
    {
      title: 'Penetration Testing Intern',
      company: 'RedTeam Security Lab',
      period: '2022 - 2023',
      description: [
        'Performed web application and network penetration tests',
        'Identified critical vulnerabilities including SQLi, XSS, and misconfigurations',
        'Created detailed reports and remediation strategies',
        'Collaborated with blue team for security improvement'
      ]
    }
  ];

  return (
    <section id="experience">
      <h2 className="section-title">
        <i className="fas fa-briefcase"></i> // OPERATIONAL HISTORY
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(8px)',
              padding: '1.7rem',
              border: '1px solid #ff1100',
              transition: '0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00ffc3';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 195, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#ff1100';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <h3 style={{ color: '#ff1100' }}>{exp.title}</h3>
              <span style={{ color: '#00ffc3', fontFamily: 'monospace' }}>{exp.period}</span>
            </div>
            <p style={{ color: '#83ffcf', marginBottom: '0.5rem' }}>{exp.company}</p>
            <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              {exp.description.map((item, i) => (
                <li key={i} style={{ marginBottom: '0.3rem' }}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;