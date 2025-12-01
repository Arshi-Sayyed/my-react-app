import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* COLUMN 1 */}
      <div className="footer-column">
        <h3>About the Company</h3>
        <p>
          We provide modern digital solutions that help brands build
          an online presence and grow business with design, development,
          and marketing services.
        </p>
      </div>

      {/* COLUMN 2 */}
      <div className="footer-column">
        <h3>Menu</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>

      {/* COLUMN 3 */}
      <div className="footer-column">
        <h3>Quick Services</h3>
        <ul>
          <li>Web Development</li>
          <li>UI/UX Design</li>
          <li>SEO Optimization</li>
          <li>Support</li>
        </ul>
      </div>

      {/* COLUMN 4 */}
      <div className="footer-column">
        <h3>Contact Us</h3>
        <p>Email: info@example.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: Mumbai, India</p>
      </div>

    </footer>
  );
}
