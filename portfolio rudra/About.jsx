import React from 'react';

const About = () => {
  return (
    <section id="about">
      <h2 className="section-title">
        <i className="fas fa-user-astronaut"></i> // ACCESSING PROFILE
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(4px)',
        padding: '2rem',
        border: '1px solid #ff1100'
      }}>
        <div>
          <p>
            <strong><i className="fas fa-map-marker-alt"></i> China | Computer Engineering Student & Huawei Engineer</strong>
          </p>
          <p style={{ marginTop: '1rem' }}>
            I'm Rudra Pandit, currently pursuing Computer Engineering in China, working as a 
            <span style={{ color: '#00ffc3' }}> Network Administrator & Cyber Security Engineer at Huawei Technologies</span>. 
            My passion for offensive & defensive security drives me to fortify critical infrastructure against APTs.
          </p>
          <p style={{ marginTop: '1rem' }}>
            I specialize in Wireshark deep-dives, Nmap automation, CCNA/CCNP routing & switching, 
            and penetration testing. In my free time, I break things ethically and build secure network architectures.
          </p>
          <div style={{
            background: '#0a0a0a',
            padding: '1rem',
            borderRadius: '0px',
            fontFamily: 'monospace',
            marginTop: '1rem',
            borderLeft: '4px solid #00ffc3',
            color: '#83ffcf'
          }}>
            <i className="fas fa-globe"></i> Huawei CN | NetAdmin | Security Ops<br />
            &gt;&gt; Managing 250+ nodes • Zero-day monitoring • IDS/IPS ruleset<br />
            #_ "Secure by design, defend by default."
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Credentials & Role</h3>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <i className="fas fa-check-circle" style={{ color: '#ff1100' }}></i> CCNA + CCNP (Enterprise) Trained
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <i className="fas fa-check-circle" style={{ color: '#00ffc3' }}></i> Huawei Certified Network Associate (HCIA)
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <i className="fas fa-trophy"></i> TryHackMe Top 5% | HTB Pro Labs
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <i className="fas fa-china-railway"></i> Network Administrator @ Huawei (China)
            </li>
          </ul>
          <div style={{
            background: '#0a0a0a',
            padding: '1rem',
            borderRadius: '0px',
            fontFamily: 'monospace',
            marginTop: '1rem',
            borderLeft: '4px solid #00ffc3'
          }}>
            <i className="fas fa-shield-virus"></i> Current OPS: Wireshark packet analysis, 
            tracking potential intrusions, and hardening firewalls across global segments.
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;