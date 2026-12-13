import React from "react";
import { Link } from "react-router-dom";
import cars from "../data/cars";

const divisions = [
  {
    id: "Mercedes-Benz",
    name: "Mercedes-Benz",
    description: "The original. Refined for every road.",
    count: (car) =>
      !car.name.includes("AMG") &&
      !car.name.includes("Maybach") &&
      car.fuel !== "Electric",
  },
  {
    id: "AMG",
    name: "Mercedes-AMG",
    description: "Performance born from the racetrack.",
    count: (car) => car.name.includes("AMG"),
  },
  {
    id: "Maybach",
    name: "Mercedes-Maybach",
    description: "A quieter, more personal kind of luxury.",
    count: (car) => car.name.includes("Maybach"),
  },
  {
    id: "EQ",
    name: "Mercedes-EQ",
    description: "Electric. Effortless. Unmistakably Mercedes.",
    count: (car) => car.fuel === "Electric",
  },
];

const types = [
  ["Sedan", "Elegant comfort for every road", "fa-car-side"],
  ["SUV", "Space, presence, possibility", "fa-car"],
  ["Luxury", "The art of arriving", "fa-gem"],
  ["Coupe", "A distinctive point of view", "fa-gauge-high"],
  ["Sports", "Performance with a pulse", "fa-flag-checkered"],
  ["Electric", "A new charge of freedom", "fa-bolt"],
];

function MercedesLogo({ division }) {
  if (division === "AMG")
    return (
      <span className="wordmark-amg">
        <i />
        AMG
      </span>
    );
  if (division === "Maybach")
    return (
      <svg
        className="division-maybach"
        viewBox="0 0 100 70"
        aria-label="Mercedes-Maybach emblem">
        <path d="M6 58 26 9l24 37L74 9l20 49M17 58h67M26 9l24 37L74 9M37 58l13-12 13 12" />
      </svg>
    );
  if (division === "EQ")
    return (
      <span className="wordmark-eq">
        <i />
        EQ
      </span>
    );
  return (
    <svg
      className="division-star"
      viewBox="0 0 100 100"
      aria-label="Mercedes-Benz three-pointed star">
      <circle cx="50" cy="50" r="44" />
      <path d="M50 7v43L25 82M50 50l25 32" />
    </svg>
  );
}

function Brands() {
  const counts = Object.fromEntries(
    types.map(([type]) => [
      type,
      cars.filter((car) => car.category === type).length,
    ]),
  );
  return (
    <section className="brands-page">
      <div className="brands-hero">
        <div className="brands-hero-image" aria-hidden="true" />
        <div className="brands-hero-shade" aria-hidden="true" />
        <div className="container brands-hero-copy">
          <span className="eyebrow">A WORLD OF ITS OWN</span>
          <h1>
            One name.
            <br />
            <em>Endless ways to move.</em>
          </h1>
          <p>
            Explore the distinct worlds within Mercedes-Benz, from hand-finished
            luxury to all-electric innovation.
          </p>
        </div>
      </div>
      <div className="container py-5">
        <div className="division-heading">
          <div>
            <span className="eyebrow eyebrow-muted">
              FOUR EXPRESSIONS OF EXCELLENCE
            </span>
            <h2>
              Choose your <em>world.</em>
            </h2>
          </div>
          <span className="division-count">
            {cars.length} models · one three-pointed star
          </span>
        </div>
        <div className="division-grid">
          {divisions.map((division) => (
            <Link
              className="division-card"
              key={division.id}
              to={`/cars?division=${encodeURIComponent(division.id)}`}>
              <span
                className={`division-logo division-${division.id.toLowerCase()}`}>
                <MercedesLogo division={division.id} />
              </span>
              <strong>{division.name}</strong>
              <p>{division.description}</p>
              <span className="division-model-count">
                {cars.filter(division.count).length} models{" "}
                <i className="fa-solid fa-arrow-right" />
              </span>
            </Link>
          ))}
        </div>
        <div className="section-heading-row types-heading">
          <div>
            <span className="eyebrow eyebrow-muted">FIND YOUR FIT</span>
            <h2>
              Explore by <em>body style.</em>
            </h2>
          </div>
        </div>
        <div className="row g-3">
          {types.map(([type, description, icon]) => (
            <div className="col-md-6 col-xl-4" key={type}>
              <Link
                className="type-tile"
                to={`/cars?category=${encodeURIComponent(type)}`}>
                <span className="type-icon">
                  <i className={`fa-solid ${icon}`} />
                </span>
                <span>
                  <strong>{type}</strong>
                  <small>{description}</small>
                  <small className="type-count">
                    {counts[type]} models{" "}
                    <i className="fa-solid fa-arrow-right ms-1" />
                  </small>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Brands;
