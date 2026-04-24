import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [animated, setAnimated] = useState(false);

  const skills = [
    { name: 'Wireshark / Traffic Analysis', level: 92 },
    { name: 'Penetration Testing (Web/Network)', level: 88 },
    { name: 'Nmap / Masscan / Recon', level: 95 },
    { name: 'CCNA / CCNP (Routing & Switching)', level: 85 },
    { name: 'Python / Bash Automation', level: 75 },
    { name: 'Burp Suite / Metasploit', level: 80 },
    { name: 'Huawei Network Security (Firewall/IDS)', level: 89 },
    { name: 'Linux / Kali Linux', level: 90 }
  ];

  useEffect(() => {
    if (inView && !animated) {
      setAnimated(true);
    }
  }, [inView, animated]);

  return (
    <section id="skills" ref={ref}>
      <h2 className="section-title">
        <i className="fas fa-crosshairs"></i> // ARMORY // SKILL MATRIX
      </h2>
      <div style={{
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(4px)',
        padding: '2rem',
        border: '1px solid #ff1100'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {skills.map((skill, idx) => (
            <div key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>{skill.name}</span>
                <span style={{ color: '#00ffc3' }}>{skill.level}%</span>
              </div>
              <div style={{ background: '#1e1e1e', height: '10px', borderRadius: '0px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #ff1100, #00ffc3)',
                    width: animated ? `${skill.level}%` : '0%',
                    transition: 'width 1.2s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div style={{
          background: '#0a0a0a',
          padding: '1rem',
          borderRadius: '0px',
          fontFamily: 'monospace',
          marginTop: '2rem',
          borderLeft: '4px solid #00ffc3'
        }}>
          <i className="fas fa-terminal"></i> root@RudraPentest:~# skillset --active<br />
          [+] Wireshark filters, Nmap NSE, Cisco CLI, Huawei VRP, IDS/IPS evasion techniques.<br />
          [+] Certified mindset: Red team assessments & Blue team detection engineering.
        </div>
      </div>
    </section>
  );
};

export default Skills;