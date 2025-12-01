import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
   <section className="hero-section">
  <div className="hero-overlay">
    <div className="hero-content">
      <h1>Welcome to My React App</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio
        deserunt repellat eaque molestiae!
      </p>
      <button className="hero-btn">Get Started</button>
    </div>
  </div>
</section>
 
    
  );
};

export default HeroSection;
