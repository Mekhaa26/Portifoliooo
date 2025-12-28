import React from 'react';
import { FaLinkedin, FaFacebookF, FaInstagram, FaGithub } from 'react-icons/fa';
import { Link as ScrollLink } from 'react-scroll';

export default function Footer(){
  return (
    <footer className="footer">
      <div className='footer-section'>
         <ScrollLink to="home" smooth offset={-70} className="nav-link Portfolio">Portfolio</ScrollLink>
        <div className='icon-section'>
          <a className="icon-btn btn2" href="#"><FaLinkedin/></a>
          <a className="icon-btn btn2" href="#"><FaFacebookF/></a>
          <a className="icon-btn btn2" href="#"><FaInstagram/></a>
          <a className="icon-btn btn2" href="#"><FaGithub/></a>
        </div>
      </div>
    </footer>
  );
}
