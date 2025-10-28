import React from 'react';
import './Navbar.css';
import { FaLinkedinIn, FaInstagram, FaGithub, FaFacebookF } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="restaurant-logo"> <h3>GOLDEN CRAVE</h3></div>
      
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Our Menu</a></li>
         <li><a href="#reservation">Reservation</a></li>
        <li><a href="#about">Our Story</a></li>
        <li><a href="#contact">Location</a></li>
      </ul>
      
      <div className="social-links">
       <a href="Your_LinkedIn_URL" target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn /> 
        </a>
        <a href="Your_Instagram_URL" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href="Your_GitHub_URL" target="_blank" rel="noopener noreferrer">
          <FaGithub />
        </a>
        <a href="Your_Facebook_URL" target="_blank" rel="noopener noreferrer">
          <FaFacebookF />
        </a>
      </div>
      
      <button className="connect-btn">Book A Table</button>
    </nav>
  );
}
export default Navbar;
