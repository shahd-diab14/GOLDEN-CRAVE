import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Welcome';
import Menu from './components/Menu';
import Reservation from './components/Reservaton';
import Services from './components/Services'; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Menu />
      <Reservation />
      <Footer />
    </div>
  );
}
export default App;
