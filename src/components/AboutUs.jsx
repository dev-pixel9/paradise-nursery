import React from 'react';
import '../styles/AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <div className="about-us-content">
        <h1>About Paradise Nursery</h1>
        
        <section className="company-info">
          <h2>Our Story</h2>
          <p>
            Paradise Nursery was founded with a passion for bringing the beauty of nature into every home. 
            For over 15 years, we have been dedicated to providing high-quality, healthy houseplants and 
            expert gardening advice to plant enthusiasts across the country.
          </p>
        </section>

        <section className="mission">
          <h2>Our Mission</h2>
          <p>
            To make plant care accessible and enjoyable for everyone by offering a curated selection of 
            the finest houseplants, complemented by expert guidance and exceptional customer service.
          </p>
        </section>

        <section className="values">
          <h2>Our Values</h2>
          <ul>
            <li><strong>Quality:</strong> We carefully select and nurture each plant to ensure healthy, vibrant specimens</li>
            <li><strong>Sustainability:</strong> We practice eco-friendly growing methods and sustainable packaging</li>
            <li><strong>Customer Focus:</strong> Your satisfaction is our priority, with dedicated support for all your plant needs</li>
            <li><strong>Community:</strong> We believe in fostering a community of plant lovers and sharing knowledge</li>
          </ul>
        </section>

        <section className="expertise">
          <h2>Why Choose Paradise Nursery?</h2>
          <ul>
            <li>Expert selection of rare and common houseplants</li>
            <li>Detailed care instructions for each plant</li>
            <li>Healthy, well-maintained plants guaranteed</li>
            <li>Fast and secure shipping</li>
            <li>Responsive customer support team</li>
            <li>Educational resources for plant care</li>
          </ul>
        </section>

        <section className="contact-info">
          <h2>Contact Us</h2>
          <p>
            Have questions? We'd love to hear from you!
          </p>
          <p>
            <strong>Email:</strong> info@paradisesnursery.com<br />
            <strong>Phone:</strong> 1-800-PLANTS-1<br />
            <strong>Location:</strong> Paradise Nursery HQ, Garden City, CA
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
