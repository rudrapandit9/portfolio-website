import React from 'react';

const Blogs = () => {
  const posts = [
    {
      title: "Wireshark Mastery: Detecting Cobalt Strike Beacons",
      date: "May 10, 2025",
      excerpt: "Advanced filters to extract malicious TLS handshakes and unusual DNS patterns."
    },
    {
      title: "Nmap for Massive Huawei Infrastructure",
      date: "May 5, 2025",
      excerpt: "Optimizing scans across 2,000+ subnets: NDiff & NSE automation story."
    },
    {
      title: "CCNP Route: BGP Security & Prefix Filtering",
      date: "April 28, 2025",
      excerpt: "How to prevent route leaks using RPKI & prefix-lists in enterprise edge routers."
    },
    {
      title: "Pen Testing from China: Red team mindset",
      date: "April 20, 2025",
      excerpt: "Lessons learned simulating attacks on global cloud infrastructure."
    }
  ];

  const handleReadMore = (title) => {
    alert(`🔓 Full blog: "${title}" — Coming soon on Rudra's cyber zine.`);
  };

  return (
    <section id="blogs">
      <h2 className="section-title">
        <i className="fas fa-newspaper"></i> // CYBER BLOG // SECURITY INSIGHTS
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {posts.map((post, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(8px)',
              padding: '1.7rem',
              border: '1px solid #ff1100',
              transition: '0.3s',
              cursor: 'pointer'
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
            <div style={{ color: '#00ffc3', fontFamily: 'monospace', marginBottom: '0.5rem' }}>
              <i className="far fa-calendar-alt"></i> {post.date}
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', margin: '0.5rem 0' }}>{post.title}</h3>
            <p>{post.excerpt}</p>
            <button
              onClick={() => handleReadMore(post.title)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ff1100',
                fontFamily: 'monospace',
                cursor: 'pointer',
                marginTop: '12px',
                fontSize: '0.9rem'
              }}
            >
              [ READ ] &gt;&gt;
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blogs;