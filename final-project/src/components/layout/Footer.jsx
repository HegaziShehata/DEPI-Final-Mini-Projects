import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <section className="footer-banner">
          <div className="footer-brand-panel">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" />
              <path d="M50 7v43L25 82M50 50l25 32" />
            </svg>
            <strong>DriveNow</strong>
            <small>Mercedes-Benz collection</small>
          </div>
          <div className="footer-message">
            <span className="eyebrow">THE DRIVE IS YOURS</span>
            <h2>
              Make every arrival
              <br />
              <em>unforgettable.</em>
            </h2>
            <p>Find the Mercedes-Benz that makes the journey matter.</p>
          </div>
          <div className="footer-actions">
            <Link to="/cars" className="footer-book-link">
              Book a car <i className="fa-solid fa-arrow-right" />
            </Link>
            <Link to="/brands" className="footer-view-link">
              Explore the collection
            </Link>
          </div>
        </section>
        <div className="footer-bottom">
          <Link to="/home" className="footer-wordmark">
            Drive<span>Now</span>
          </Link>
          <nav>
            <Link to="/home">Home</Link>
            <Link to="/cars">Cars</Link>
            <Link to="/brands">Brands</Link>
            <Link to="/my-bookings">My Bookings</Link>
          </nav>
          <small>
            © {new Date().getFullYear()} DriveNow · Mercedes-Benz collection
          </small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
