import React from 'react';
import './Welcome.css';
import { TypeAnimation } from 'react-type-animation';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p className="welcome-tag">A Taste of Elegance</p>
        <h1>
          <TypeAnimation
            sequence={[
            
             'Hi!I am Shahd Welcome All In My Restaurant',1000, 
              () => {
                console.log('Sequence finished');
              },
            ]}
            wrapper="span"
            repeat={Infinity} 
            cursor={true} 
          />
        </h1>
        <a href="#connect" className="connect-link">
          Let's Connect →
        </a>
      </div>
      
      <div className="hero-illustration">
      </div>
    </section>
  );
}

export default Hero;