import React from 'react';
import { FaGift, FaSeedling, FaStar, FaHeart, FaBirthdayCake } from 'react-icons/fa';
import Header from './components/Header';
import MemeGallery from './components/MemeGallery';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="background-icons">
        <FaSeedling className="flower-icon" />
        <FaGift className="gift-icon" />
        <FaStar className="star-icon" />
        <FaHeart className="heart-icon" />
        <FaBirthdayCake className="cake-icon" />
      </div>
      <Header />
      <MemeGallery />
      <Footer />
    </div>
  );
}

export default App;
