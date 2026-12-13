import React from "react";
import { Link } from "react-router-dom";
import cars from "../../data/cars";
import CarCard from "../../components/cars/CarCard";
import Gauge from "../../components/common/Gauge";
import wheelImage from "../../assets/amg-wheel.jpg";

function Home() {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      (e.clientX - r.left) / r.width - 0.5,
    );
    e.currentTarget.style.setProperty(
      "--my",
      (e.clientY - r.top) / r.height - 0.5,
    );
  };
  const featured = [cars[25], cars[8], cars[31], cars[18], cars[14], cars[33]];
  return (
    <>
      <section className="hero-section" onMouseMove={move}>
        <div
          className="hero-image"
          role="img"
          aria-label="Mercedes-Benz at night"
        />
        <div className="hero-flare" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> THE MERCEDES-BENZ COLLECTION
            </span>
            <h1>
              Every journey
              <br />
              deserves <em>an icon.</em>
            </h1>
            <p>
              Find your Mercedes-Benz. From the unmistakable G-Class to the
              all-electric EQ range, make every mile your own.
            </p>
            <div className="hero-actions">
              <Link to="/cars" className="btn btn-primary btn-lg">
                Explore the collection{" "}
                <i className="fa-solid fa-arrow-right ms-2" />
              </Link>
              <Link to="/brands" className="hero-text-link">
                Discover Mercedes-Benz{" "}
                <i className="fa-solid fa-arrow-up-right-from-square ms-1" />
              </Link>
            </div>
            <div className="hero-stats">
              <Gauge
                value={cars.length}
                max={cars.length + 8}
                label="models to discover"
              />
              <div>
                <strong>100%</strong>
                <span>Mercedes-Benz</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>ready when you are</span>
              </div>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#featured">
          <span /> Scroll to explore
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>
          {[...cars, ...cars].slice(0, 24).map((c, i) => (
            <span key={i}>{c.name.replace("Mercedes-Benz ", "")}</span>
          ))}
        </div>
      </div>

      <section className="collection-intro" id="featured">
        <div className="container py-5">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow eyebrow-muted">MADE FOR THE MOMENT</span>
              <h2>
                Find your <em>Mercedes.</em>
              </h2>
              <p className="text-muted">
                A considered collection of icons, crafted for every kind of
                escape.
              </p>
            </div>
            <Link to="/cars" className="btn btn-outline-dark collection-link">
              View all {cars.length} models{" "}
              <i className="fa-solid fa-arrow-right ms-2" />
            </Link>
          </div>
          <div className="row g-4">
            {featured.map((car) => (
              <div className="col-md-6 col-xl-4" key={car.id}>
                <CarCard car={car} />
              </div>
            ))}
          </div>
          <div className="collection-banner mt-5">
            <div>
              <span className="eyebrow">THE ELECTRIC EDITION</span>
              <h3>
                Meet the future
                <br />
                of Mercedes-Benz.
              </h3>
              <p>
                Discover the all-electric EQ family, where effortless
                performance meets a new kind of luxury.
              </p>
              <Link to="/cars?category=Electric" className="btn btn-light">
                Explore electric <i className="fa-solid fa-arrow-right ms-2" />
              </Link>
            </div>
            <img
              className="banner-image"
              src={wheelImage}
              alt="Mercedes-AMG alloy wheel"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
