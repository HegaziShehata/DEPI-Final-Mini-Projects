import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useCarGallery from "../../hooks/useCarGallery";

function CarCard({ car }) {
  const images = useCarGallery(car);
  const [selectedIndex, setSelectedIndex] = useState(0);
  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = window.setInterval(
      () => setSelectedIndex((index) => (index + 1) % images.length),
      4500,
    );
    return () => window.clearInterval(timer);
  }, [images.length]);
  const selectedImage = images[selectedIndex] || images[0];
  const [imageFailed, setImageFailed] = useState(false);
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${-y * 7}deg`);
    e.currentTarget.style.setProperty("--ry", `${x * 9}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  const moveImage = (direction) => {
    setSelectedIndex(
      (index) => (index + direction + images.length) % images.length,
    );
    setImageFailed(false);
  };
  return (
    <article
      className="card h-100 shadow-sm border-0 car-card"
      onMouseMove={tilt}
      onMouseLeave={untilt}>
      <div
        className="car-gallery-frame"
        onTouchStart={(event) => {
          event.currentTarget.dataset.touchX = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const delta =
            event.changedTouches[0].clientX -
            Number(event.currentTarget.dataset.touchX || 0);
          if (Math.abs(delta) > 45 && images.length > 1)
            moveImage(delta < 0 ? 1 : -1);
        }}>
        <Link to={`/cars/${car.id}`} className="car-card-main-image">
          <img
            src={imageFailed ? car.fallback : selectedImage}
            onError={() => setImageFailed(true)}
            className="card-img-top"
            alt={`${car.year} ${car.name}`}
          />
        </Link>
        {images.length > 1 && (
          <>
            <button
              type="button"
              className="gallery-arrow gallery-prev"
              onClick={() => moveImage(-1)}
              aria-label="Previous photo">
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              type="button"
              className="gallery-arrow gallery-next"
              onClick={() => moveImage(1)}
              aria-label="Next photo">
              <i className="fa-solid fa-chevron-right" />
            </button>
            <span className="gallery-count">
              {selectedIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="car-thumbnails">
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              className={
                selectedIndex === index
                  ? "car-thumbnail active"
                  : "car-thumbnail"
              }
              onClick={() => {
                setSelectedIndex(index);
                setImageFailed(false);
              }}
              aria-label={`Show ${car.name} photo ${index + 1}`}>
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <span className="badge bg-primary">{car.category}</span>
          <small className="text-muted">{car.year}</small>
        </div>
        <h5 className="card-title fw-bold mt-2">{car.name}</h5>
        <p className="text-muted mb-2">{car.brand}</p>
        <div className="car-specs">
          <span>
            <i className="fa-solid fa-gas-pump" />
            {car.fuel}
          </span>
          <span>
            <i className="fa-solid fa-gears" />
            Auto
          </span>
          <span>
            <i className="fa-solid fa-users" />
            {car.seats}
          </span>
        </div>
        <h5 className="text-primary fw-bold">
          ${car.price} <small className="text-muted fs-6">/ day</small>
        </h5>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="car-year-tag">{car.year} model</span>
          <Link to={`/cars/${car.id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
export default CarCard;
