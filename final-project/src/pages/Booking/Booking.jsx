import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import cars from "../../data/cars";
import { BookingContext } from "../../context/BookingContext";
import BookingSteps from "../../components/booking/BookingSteps";
import useCarGallery from "../../hooks/useCarGallery";

const localToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};
const MIN_DATE = "2027-01-01",
  MAX_DATE = "2030-12-31";
const DATE_RANGE_MESSAGE = "Date must be between 01/01/2027 and 31/12/2030.";
const outOfRange = (value) =>
  Boolean(value) &&
  (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < MIN_DATE || value > MAX_DATE);
const dateValue = (value) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
const validCardNumber = (value) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 16) return false;
  let sum = 0,
    double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (double && (n *= 2) > 9) n -= 9;
    sum += n;
    double = !double;
  }
  return sum % 10 === 0;
};
const validFutureExpiry = (value) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]),
    year = 2000 + Number(match[2]),
    now = new Date();
  return (
    year > now.getFullYear() ||
    (year === now.getFullYear() && month >= now.getMonth() + 1)
  );
};

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addBooking } = useContext(BookingContext);

  const car = cars.find((car) => car.id === Number(id));

  const carGallery = useCarGallery(car || cars[0]);

  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cardDetails, setCardDetails] = useState({
    holder: "",
    number: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    startDate: "",
    endDate: "",
  });

  if (!car) {
    return (
      <div className="container text-center py-5">
        <h2>Car Not Found</h2>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/cars")}>
          Back to Cars
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors((current) => ({
      ...current,
      [e.target.name]:
        (e.target.name === "startDate" || e.target.name === "endDate") &&
        outOfRange(e.target.value)
          ? DATE_RANGE_MESSAGE
          : "",
      dates: "",
    }));
  };

  const calculateTotal = () => {
    if (!formData.startDate || !formData.endDate) return 0;

    const start = dateValue(formData.startDate);
    const end = dateValue(formData.endDate);
    const days = Math.ceil((end - start) / 86400000);

    return days > 0 ? days * car.price : 0;
  };

  const handleNext = () => {
    const today = dateValue(localToday()),
      start = dateValue(formData.startDate),
      end = dateValue(formData.endDate);
    const nextErrors = {};
    if (!formData.startDate || !Number.isFinite(start) || start < today)
      nextErrors.startDate = "Pickup date must be today or a future date.";
    if (!formData.endDate || !Number.isFinite(end))
      nextErrors.endDate = "Choose a valid return date.";
    else if (Number.isFinite(start) && end <= start)
      nextErrors.endDate = "Return date must be after the pickup date.";
    if (outOfRange(formData.startDate))
      nextErrors.startDate = DATE_RANGE_MESSAGE;
    if (outOfRange(formData.endDate)) nextErrors.endDate = DATE_RANGE_MESSAGE;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      return;
    }

    setCurrentStep(2);
  };

  const handleBooking = (e) => {
    e.preventDefault();

    const nextErrors = {};
    const today = dateValue(localToday()),
      start = dateValue(formData.startDate),
      end = dateValue(formData.endDate);
    if (!formData.name.trim() || formData.name.trim().length < 2)
      nextErrors.name = "Enter a name with at least 2 characters.";
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim()))
      nextErrors.email = "Enter a valid email address.";
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15)
      nextErrors.phone = "Enter a valid phone number (7–15 digits).";
    if (!Number.isFinite(start) || start < today)
      nextErrors.startDate = "Pickup date must be today or a future date.";
    if (!Number.isFinite(end) || end <= start)
      nextErrors.endDate = "Return date must be after the pickup date.";
    if (paymentMethod === "card") {
      if (!cardDetails.holder.trim() || cardDetails.holder.trim().length < 2)
        nextErrors.holder = "Enter the cardholder name.";
      if (!validCardNumber(cardDetails.number))
        nextErrors.number = "Check the card number and try again.";
      if (!validFutureExpiry(cardDetails.expiry))
        nextErrors.expiry = "Use a valid expiry date in the future (MM/YY).";
      if (!/^\d{3}$/.test(cardDetails.cvv))
        nextErrors.cvv = "CVV must contain 3 digits.";
    }
    if (outOfRange(formData.startDate))
      nextErrors.startDate = DATE_RANGE_MESSAGE;
    if (outOfRange(formData.endDate)) nextErrors.endDate = DATE_RANGE_MESSAGE;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      return;
    }

    const booking = {
      id: Date.now(),
      carId: car.id,
      carName: car.name,
      carImage: carGallery[0] || car.image,
      price: car.price,
      ...formData,
      paymentMethod,
      total: calculateTotal(),
      status: "Confirmed",
    };

    addBooking(booking);

    setCurrentStep(3);
  };

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Book Your Car</h1>
        <p className="text-muted">
          Complete the steps to confirm your booking.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <BookingSteps currentStep={currentStep} />

          <div className="card shadow-sm border-0 p-4">
            {currentStep === 1 && (
              <>
                <h4 className="fw-bold mb-4">Rental Details</h4>

                <div className="mb-3">
                  <label className="form-label">Selected Car</label>
                  <input
                    type="text"
                    className="form-control"
                    value={car.name}
                    disabled
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      className="form-control"
                      value={formData.startDate}
                      onChange={handleChange}
                      min={localToday() > MIN_DATE ? localToday() : MIN_DATE}
                      max={MAX_DATE}
                      aria-invalid={Boolean(errors.startDate)}
                      required
                    />
                    {errors.startDate && (
                      <small className="field-error">{errors.startDate}</small>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      className="form-control"
                      value={formData.endDate}
                      onChange={handleChange}
                      min={
                        formData.startDate ||
                        (localToday() > MIN_DATE ? localToday() : MIN_DATE)
                      }
                      max={MAX_DATE}
                      aria-invalid={Boolean(errors.endDate)}
                      required
                    />
                    {errors.endDate && (
                      <small className="field-error">{errors.endDate}</small>
                    )}
                  </div>
                </div>

                {errors.dates && (
                  <p className="field-error" role="alert">
                    {errors.dates}
                  </p>
                )}
                <div className="alert alert-info">
                  Daily Price: ${car.price}
                  <br />
                  Total Price: ${calculateTotal()}
                </div>

                <button className="btn btn-primary w-100" onClick={handleNext}>
                  Continue
                </button>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h4 className="fw-bold mb-4">Personal Information</h4>

                <form onSubmit={handleBooking}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={formData.name}
                      onChange={handleChange}
                      minLength="2"
                      maxLength="80"
                      aria-invalid={Boolean(errors.name)}
                      required
                    />
                    {errors.name && (
                      <small className="field-error">{errors.name}</small>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength="254"
                      aria-invalid={Boolean(errors.email)}
                      required
                    />
                    {errors.email && (
                      <small className="field-error">{errors.email}</small>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength="20"
                      aria-invalid={Boolean(errors.phone)}
                      required
                    />
                    {errors.phone && (
                      <small className="field-error">{errors.phone}</small>
                    )}
                  </div>

                  <div className="payment-panel mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong>Payment method</strong>
                      <span className="payment-brands">VISA · Mastercard</span>
                    </div>
                    <label
                      className={`payment-choice ${paymentMethod === "cash" ? "selected" : ""}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={paymentMethod === "cash"}
                        onChange={() => setPaymentMethod("cash")}
                      />
                      <span>
                        <strong>Cash at pickup</strong>
                        <small>Pay when you collect your Mercedes-Benz</small>
                      </span>
                    </label>
                    <label
                      className={`payment-choice ${paymentMethod === "card" ? "selected" : ""}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                      />
                      <span>
                        <strong>Visa / Mastercard</strong>
                        <small>Enter your card details to reserve</small>
                      </span>
                    </label>
                    {paymentMethod === "card" && (
                      <div className="card-entry">
                        <p>
                          Demo payment only. Card details are not charged,
                          saved, or included with your booking.
                        </p>
                        <label className="form-label">
                          Name on card
                          <input
                            className="form-control"
                            autoComplete="cc-name"
                            required
                            minLength="2"
                            maxLength="80"
                            aria-invalid={Boolean(errors.holder)}
                            value={cardDetails.holder}
                            onChange={(event) => {
                              setCardDetails({
                                ...cardDetails,
                                holder: event.target.value,
                              });
                              setErrors((current) => ({
                                ...current,
                                holder: "",
                              }));
                            }}
                            placeholder="Cardholder name"
                          />
                          {errors.holder && (
                            <small className="field-error">
                              {errors.holder}
                            </small>
                          )}
                        </label>
                        <label className="form-label">
                          Card number
                          <input
                            className="form-control"
                            autoComplete="cc-number"
                            inputMode="numeric"
                            required
                            minLength="13"
                            maxLength="19"
                            pattern="[0-9 ]{13,19}"
                            aria-invalid={Boolean(errors.number)}
                            value={cardDetails.number}
                            onChange={(event) => {
                              setCardDetails({
                                ...cardDetails,
                                number: event.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 16)
                                  .replace(/(\d{4})(?=\d)/g, "$1 "),
                              });
                              setErrors((current) => ({
                                ...current,
                                number: "",
                              }));
                            }}
                            placeholder="0000 0000 0000 0000"
                          />
                          {errors.number && (
                            <small className="field-error">
                              {errors.number}
                            </small>
                          )}
                        </label>
                        <div className="row g-2">
                          <label className="col-7 form-label">
                            Expiry date
                            <input
                              className="form-control"
                              autoComplete="cc-exp"
                              inputMode="numeric"
                              required
                              pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                              maxLength="5"
                              aria-invalid={Boolean(errors.expiry)}
                              value={cardDetails.expiry}
                              onChange={(event) => {
                                setCardDetails({
                                  ...cardDetails,
                                  expiry: ((d) =>
                                    d.length > 2
                                      ? `${d.slice(0, 2)}/${d.slice(2)}`
                                      : d)(
                                    event.target.value
                                      .replace(/\D/g, "")
                                      .slice(0, 4),
                                  ),
                                });
                                setErrors((current) => ({
                                  ...current,
                                  expiry: "",
                                }));
                              }}
                              placeholder="MM/YY"
                            />
                            {errors.expiry && (
                              <small className="field-error">
                                {errors.expiry}
                              </small>
                            )}
                          </label>
                          <label className="col-5 form-label">
                            CVV
                            <input
                              className="form-control"
                              autoComplete="cc-csc"
                              inputMode="numeric"
                              required
                              minLength="3"
                              maxLength="3"
                              pattern="[0-9]{3}"
                              aria-invalid={Boolean(errors.cvv)}
                              value={cardDetails.cvv}
                              onChange={(event) => {
                                setCardDetails({
                                  ...cardDetails,
                                  cvv: event.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 3),
                                });
                                setErrors((current) => ({
                                  ...current,
                                  cvv: "",
                                }));
                              }}
                              placeholder="123"
                            />
                            {errors.cvv && (
                              <small className="field-error">
                                {errors.cvv}
                              </small>
                            )}
                          </label>
                        </div>
                      </div>
                    )}
                    <small className="payment-note">
                      No payment is processed by this demo.
                    </small>
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Confirm Booking · ${calculateTotal()}
                  </button>
                </form>

                <button
                  className="btn btn-outline-secondary w-100 mt-2"
                  onClick={() => setCurrentStep(1)}>
                  Back
                </button>
              </>
            )}

            {currentStep === 3 && (
              <div className="text-center py-4">
                <i className="fa-solid fa-circle-check text-success fa-4x mb-3"></i>

                <h3 className="fw-bold">Booking Confirmed!</h3>

                <p className="text-muted">
                  Your car has been booked successfully.{" "}
                  {paymentMethod === "card"
                    ? "Card payment selected (demo)."
                    : "Pay in cash when you pick up the car."}
                </p>

                <p className="payment-confirmation">
                  <strong>Payment:</strong>{" "}
                  {paymentMethod === "card"
                    ? "Visa / Mastercard (demo)"
                    : "Cash at pickup"}{" "}
                  · No payment was processed.
                </p>

                <h5 className="text-primary mb-4">
                  Total: ${calculateTotal()}
                </h5>

                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/my-bookings")}>
                  View My Bookings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Booking;
