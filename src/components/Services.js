import React from 'react';
import './Services.css';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css'; 

import Slider from 'react-slick'; 

const servicesData = [
  { name: 'Customer Service', value: 95, text: 'Expert Staff' },
  { name: 'Ingredient Quality', value: 90, text: 'Fresh & Local' },
  { name: 'Atmosphere Rating', value: 85, text: 'Luxury Seating' },
  { name: 'Fast Delivery', value: 92, text: 'Within 30 Mins' }, 
  { name: 'Health Compliance', value: 98, text: 'Fully Certified' }, 
];

function Services() {
  const settings = {
    dots: true, 
    infinite: true,
    speed: 500,
    slidesToShow: 3, 
    slidesToScroll: 1, 
    autoplay: true, 
    autoplaySpeed: 3000,
    arrows: true, 
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480, 
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <section id="services" className="services-section">
      <h2 className="section-title">Why Choose Us?</h2>
      <p className="section-subtitle">Our commitment to quality, ingredients, and service.</p>
      <Slider {...settings} className="services-slider">
        {servicesData.map((service, index) => (
          <div key={index} className="service-item-wrapper">
            <div className="service-item">
              <div className="progress-bar-container">
                <CircularProgressbar
                  value={service.value}
                  text={`${service.value}%`}
                  styles={{
                    path: { stroke: 'var(--primary-color)' }, 
                    trail: { stroke: 'rgba(255, 255, 255, 0.1)' },
                    text: { fill: 'var(--text-light)', fontSize: '18px' },
                  }}
                />
              </div>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-text">{service.text}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export default Services;
