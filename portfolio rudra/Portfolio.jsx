import React from 'react';

const Portfolio = () => {
  const projects = [
    {
      icon: 'fa-chart-line',
      title: 'Wireshark Forensics',
      badge: 'live capture',
      terminal: 'tcp.stream eq 34 → HTTP exfiltration pattern detected.\nCustom dissectors for malicious traffic.',
      desc: 'Deep packet inspection, extracting C2 beacons & lateral movement traces in enterprise networks.'
    },
    {
      icon: 'fa-sitemap',
      title: 'Nmap Ultimate Mapper',
      badge: 'recon',
      terminal: '$ nmap -sC -sV -O -p- --script vuln 172.21.45.0/24\nOpen ports: 22, 443, 8080 | OS: Linux 5.4',
      desc: 'Advanced scanning scripts for Huawei internal infrastructure audits + CVE detection.'
    },
    {
      icon: 'fa-network-wired',
      title: 'CCNA/CCNP Labs',
      badge: 'simulation',
      terminal: 'VLAN segmentation • OSPF • BGP • ACLs hardening\nRouter-on-stick, port-security & DHCP snooping',
      desc: 'Simulated multi-vendor environment to design resilient topologies (Cisco + Huawei switches).'
    },
    {
      icon: 'fa-bug',
      title: 'Huawei Security Hardening',
      badge: 'production',
      terminal: '[+] SNMPv3 config, SSH key-only, disable insecure protocols.\nAutomated compliance scanner for network devices.',
      desc: 'Strengthening Huawei CloudEngine & AR series routers against emerging threats.'
    }
  ];

  return (
    <section id="portfolio">
      <h2 className="section-title">
        <i className="fas fa-laptop-code"></i> // EXPLOIT LAB & PROJECTS
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
        gap: '2rem'
      }}>
        {projects.map((project, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(8px)',
              padding: '1.7rem',
              border: '1px solid #ff1100',
              transition: '0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.borderColor = '#00ffc3';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 195, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = '#ff1100';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3><i className={`fas ${project.icon}`}></i> {project.title}</h3>
              <span style={{
                background: 'rgba(255, 17, 0, 0.3)',
                color: '#ff9988',
                padding: '4px 12px',
                fontFamily: 'monospace',
                fontSize: '0.8rem'
              }}>{project.badge}</span>
            </div>
            <div style={{
              background: '#0a0a0a',
              padding: '0.8rem',
              fontFamily: 'monospace',
              fontSize: '0.85rem',
              margin: '0.5rem 0',
              whiteSpace: 'pre-wrap',
              color: '#83ffcf'
            }}>
              {project.terminal}
            </div>
            <p style={{ marginTop: '0.5rem' }}>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;