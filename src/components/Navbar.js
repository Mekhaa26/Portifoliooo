import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { FaLinkedin, FaFacebookF, FaGithub, FaInstagram } from 'react-icons/fa';

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="brand">Portifolio</div>
      <nav className="nav-links">
        <ScrollLink to="home" smooth offset={-70} className="nav-link">Home</ScrollLink>
        <ScrollLink to="skills" smooth offset={-70} className="nav-link">Skills</ScrollLink>
        <ScrollLink to="projects" smooth offset={-70} className="nav-link">Projects</ScrollLink>
        <a className="icon-btn" href="#" title="Linkedin"><FaLinkedin/></a>
        <a className="icon-btn" href="#" title="Facebook"><FaFacebookF/></a>
        <a className="icon-btn" href="#" title="Instagram"><FaInstagram/></a>
        <a className="icon-btn" href="#" title="Github"><FaGithub/></a>
        <ScrollLink to="connect" smooth offset={-70} className="nav-link nav-link2"><a href="#" className="nav-link" style={{border:'1px solid rgba(255,255,255,0.08)',padding:'8px 12px',borderRadius:6}}>Let's Connect</a></ScrollLink>
      </nav>
    </header>
  );
}
