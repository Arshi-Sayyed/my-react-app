import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Services from "./components/Services";

import "./App.css";
import Footer from "./components/Footer";
import FloatingButton from "./FloatingButton";

function Home() {
  return <HeroSection />;
}

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-left">
          <h2>ABOUT US</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <button className="about-btn">LEARN MORE</button>
        </div>

        <div className="about-right">
          <img src="/about_img.jpg" alt="About Illustration" />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Contact Us</h2>

          <form className="contact-form">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="contact-right">
          <img src="contact-us.png" alt="Contact Illustration" />
        </div>
      </div>
    </section>
  );
}

function App() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Header />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        <FloatingButton onClick={scrollToTop} />
      </div>
    </BrowserRouter>
  );
}

export default App;
