import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import cars from "../../data/cars";
import useCarGallery from "../../hooks/useCarGallery";

function CarDetails() {
  const { id } = useParams();

  const car = cars.find((car) => car.id === Number(id));

  const images = useCarGallery(car || cars[0]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] || images[0];
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = setInterval(() => {
      setSelectedIndex((current) => (current + 1) % images.length);
      setImageFailed(false);
    }, 3000);
    return () => clearInterval(timer);
  }, [images, selectedIndex]);

  if (!car) {
    return (
      <div className="container text-center py-5">
        <h2>Car Not Found</h2>
        <Link to="/cars" className="btn btn-primary mt-3">
          Back to Cars
        </Link>
      </div>
    );
  }

  return (
    <section className="container py-5">
      <div className="row g-5">
        <div className="col-lg-6">
          <img
            src={imageFailed ? car.fallback : selectedImage}
            onError={() => setImageFailed(true)}
            alt={`${car.name}, gallery image ${selectedIndex + 1}`}
            className="img-fluid rounded shadow-sm w-100"
            style={{ height: "400px", objectFit: "cover" }}
          />

          {images.length > 1 && (
            <div className="car-detail-thumbnails">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={image}
                  onClick={() => {
                    setSelectedIndex(index);
                    setImageFailed(false);
                  }}
                  className={
                    selectedIndex === index
                      ? "car-detail-thumbnail active"
                      : "car-detail-thumbnail"
                  }
                  aria-label={`Show ${car.name} view ${index + 1}`}>
                  <img src={image} alt={`${car.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="col-lg-6">
          <span className="badge bg-primary mb-3">{car.category}</span>

          <h1 className="fw-bold">{car.name}</h1>

          <h3 className="text-primary fw-bold my-3">
            ${car.price} <small className="text-muted fs-6">/ day</small>
          </h3>

          <p className="text-muted">{car.description}</p>

          <hr />

          <h4 className="fw-bold mb-3">Car Specifications</h4>

          <div className="row g-3">
            <div className="col-6">
              <strong>Brand:</strong> {car.brand}
            </div>

            <div className="col-6">
              <strong>Year:</strong> {car.year}
            </div>

            <div className="col-6">
              <strong>Seats:</strong> {car.seats}
            </div>

            <div className="col-6">
              <strong>Transmission:</strong> {car.transmission}
            </div>

            <div className="col-6">
              <strong>Fuel:</strong> {car.fuel}
            </div>
          </div>

          <Link
            to={`/booking/${car.id}`}
            className="btn btn-primary btn-lg w-100 mt-4">
            Book This Car
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CarDetails;
