import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import './App.css';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';

const LandingPage = () => {
  return (
    <div className="landing-page background-image">
      <div className="landing-content">
        <h1>Welcome to Paradise Nursery</h1>
        <p>Bring the beauty of nature into your home with our premium houseplants</p>
        <Link to="/products" className="get-started-btn" onClick={() => {}}>Get Started</Link>
      </div>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app-container">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/cart" element={<CartItem />} />
              <Route path="/about" element={<AboutUs />} />
            </Routes>
          </main>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
