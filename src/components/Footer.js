import React from 'react';
import './Footer.css';
import { FaLinkedinIn, FaInstagram, FaGithub, FaFacebookF } from 'react-icons/fa'; 

function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    console.log('Subscribed with:', email);
    alert(`Thank you for subscribing with ${email}!`);
  };

  return (
    <footer>
      <div className="footer-top-subscribe">
        <div className="subscribe-content">
          <p>Get the latest news & special offers!</p>
          <form onSubmit={handleSubscribe} className="subscribe-form">
            <input 
              type="email" 
              name="email" 
              placeholder="Enter Your Email Address" 
              required 
            />
            <button type="submit" className="submit-btn connect-btn">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-main-content">
        <div className="footer-column logo-col">
          <div className="restaurant-logo"><h2>GOLDEN CRAVE</h2></div>
          <p className="footer-description">
            Experience world-class food in a setting of unparalleled luxury.
          </p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Our Menu</a></li>
            <li><a href="#services">Our Promise</a></li>
            <li><a href="#reservation">Reservations</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
          <div className="footer-social-links">
            <a href="#" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          </div>
          <p className="contact-info">
            (555) 123-4567 <br/>
            info@culinaryhaven.com
          </p>
        </div>
      </div>
      <div className="footer-bottom-copyright">
        <p>
          &copy; {new Date().getFullYear()} GOLDEN CRAVE. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
