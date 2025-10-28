import React, { useState } from 'react';
import './Reservaton.css'
function Reservation() {
  const [reservationData, setReservationData] = useState({
    name: '',
    date: '',
    time: '',
    guests: 1
  });

  const handleChange = (e) => {
    setReservationData({ ...reservationData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reservation Submitted:', reservationData);
    alert(`Thank you, ${reservationData.name}! Your table for ${reservationData.guests} is booked.`);
  };

  return (
    <section id="reservation" className="reservation-section">
      <div className="reservation-details-illustration">
      </div>
      
      <div className="reservation-form-container">
        <h3>Book Your Table</h3>
        <p>Ensure your seat by booking in advance. We look forward to hosting you.</p>
        
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} />
          <input type="tel" name="phone" placeholder="Phone Number" required onChange={handleChange} />
          <input type="date" name="date" required onChange={handleChange} />
          
          <select name="time" required onChange={handleChange}>
            <option value="">Select Time</option>
            <option value="18:00">6:00 PM</option>
            <option value="20:00">8:00 PM</option>
          </select>

          <input type="number" name="guests" placeholder="Number of Guests" min="1" required onChange={handleChange} />
          
          <button type="submit" className="reserve-btn">Confirm Reservation</button>
        </form>
      </div>
    </section>
  );
}

export default Reservation;
