import React, { useState } from "react";
import cars from "../../data/cars";
import CarCard from "../../components/cars/CarCard";
import { useSearchParams } from "react-router-dom";

function Cars() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get("category") || "All",
  );
  const [maxPrice, setMaxPrice] = useState(600);
  const selectedBrand = searchParams.get("brand") || "All";
  const setSelectedBrand = (brand) =>
    setSearchParams(brand === "All" ? {} : { brand });
  const selectedDivision = searchParams.get("division") || "All";
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const categories = [
    "All",
    "Sedan",
    "SUV",
    "Luxury",
    "Coupe",
    "Sports",
    "Electric",
  ];
  const brands = ["All", ...new Set(cars.map((car) => car.brand))];

  const filteredCars = cars.filter((car) => {
    const categoryMatch =
      selectedCategory === "All" ||
      car.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const priceMatch = car.price <= maxPrice;

    const brandMatch = selectedBrand === "All" || car.brand === selectedBrand;
    const divisionMatch =
      selectedDivision === "All" ||
      (selectedDivision === "AMG" && car.name.includes("AMG")) ||
      (selectedDivision === "Maybach" && car.name.includes("Maybach")) ||
      (selectedDivision === "EQ" && car.fuel === "Electric") ||
      (selectedDivision === "Mercedes-Benz" &&
        !car.name.includes("AMG") &&
        !car.name.includes("Maybach") &&
        car.fuel !== "Electric");
    return (
      categoryMatch &&
      priceMatch &&
      brandMatch &&
      divisionMatch &&
      `${car.brand} ${car.name} ${car.year}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });
  if (sort === "low") filteredCars.sort((a, b) => a.price - b.price);
  if (sort === "high") filteredCars.sort((a, b) => b.price - a.price);

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="eyebrow eyebrow-muted">
          THE MERCEDES-BENZ COLLECTION
        </span>
        <h1 className="fw-bold mt-2">
          Find your <em>Mercedes.</em>
        </h1>
        <p className="text-muted">
          Find the perfect car for your next journey.
        </p>
      </div>

      <div className="row mb-4">
        <div className="col-12 mb-3">
          <div className="car-search-box">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <input
              className="form-control"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by make, model, or year"
              aria-label="Search cars"
            />
          </div>
        </div>
        <div className="col-12 mb-4">
          <label className="form-label fw-bold">Mercedes-Benz models</label>
          <div className="d-flex flex-wrap gap-2">
            {brands.map((brand) => (
              <button
                key={brand}
                className={`btn ${selectedBrand === brand ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setSelectedBrand(brand)}>
                {brand === "All" ? "All models" : brand}
                {brand !== "All" && (
                  <small className="ms-1">
                    ({cars.filter((car) => car.brand === brand).length})
                  </small>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="col-md-8">
          <label className="form-label fw-bold">Category</label>

          <div className="d-flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`btn ${
                  selectedCategory === category
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() => setSelectedCategory(category)}>
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="col-md-4 mt-3 mt-md-0">
          <label className="form-label fw-bold">
            Maximum Price: ${maxPrice} / day
          </label>

          <input
            type="range"
            className="form-range"
            min="50"
            max="600"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span>{filteredCars.length} cars available</span>
        <select
          className="form-select w-auto"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort cars">
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <div className="row g-4">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <div className="col-md-6 col-lg-4" key={car.id}>
              <CarCard car={car} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h4>No cars found</h4>
            <p className="text-muted">
              Try changing the category or price filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cars;
