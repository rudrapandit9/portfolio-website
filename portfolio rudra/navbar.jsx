// components/Navbar.jsx
import React from 'react';

const Navbar = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">
        0x3L1AS <span className="logo-sub">// netsec architect</span>
      </div>
      <div className="nav-links">
        <a href="#about" onClick={(e) => { e.preventDefault(); handleScroll('about'); }}>[about]</a>
        <a href="#skills" onClick={(e) => { e.preventDefault(); handleScroll('skills'); }}>[skills]</a>
        <a href="#experience" onClick={(e) => { e.preventDefault(); handleScroll('experience'); }}>[experience]</a>
        <a href="#blogs" onClick={(e) => { e.preventDefault(); handleScroll('blogs'); }}>[blogs]</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); handleScroll('contact'); }}>[contact]</a>
      </div>
    </nav>
  );
};

export default Navbar;