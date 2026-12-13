import React, { useContext } from "react";
import { BookingContext } from "../../context/BookingContext";
import { useAuth } from "../../context/AuthContext";
import cars from "../../data/cars";
import useCarGallery from "../../hooks/useCarGallery";

function BookingImage({ booking }) {
  const car = cars.find((item) => item.id === booking.carId) || cars[0];
  const images = useCarGallery(car);
  const [failed, setFailed] = React.useState(false);
  return (
    <img
      src={failed ? car.fallback : images[0] || booking.carImage}
      onError={() => setFailed(true)}
      className="card-img-top"
      alt={booking.carName}
      style={{ height: "200px", objectFit: "cover" }}
    />
  );
}

function MyBookings() {
  const { bookings, cancelBooking } = useContext(BookingContext);
  const { user } = useAuth();
  const myBookings = bookings.filter(
    (booking) =>
      !booking.email ||
      booking.email.toLowerCase() === user?.email?.toLowerCase(),
  );

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">My Bookings</h1>
        <p className="text-muted">Manage your car rental bookings.</p>
      </div>

      {myBookings.length === 0 ? (
        <div className="text-center py-5">
          <i className="fa-solid fa-car text-primary fa-4x mb-3"></i>

          <h3>No Bookings Yet</h3>

          <p className="text-muted">You haven't booked any cars yet.</p>
        </div>
      ) : (
        <div className="row g-4">
          {myBookings.map((booking) => (
            <div className="col-md-6 col-lg-4" key={booking.id}>
              <div className="card h-100 shadow-sm border-0">
                <BookingImage booking={booking} />

                <div className="card-body">
                  <h5 className="fw-bold">{booking.carName}</h5>

                  <p className="mb-2">
                    <strong>Name:</strong> {booking.name}
                  </p>

                  <p className="mb-2">
                    <strong>Start Date:</strong> {booking.startDate}
                  </p>

                  <p className="mb-2">
                    <strong>End Date:</strong> {booking.endDate}
                  </p>

                  <p className="mb-2">
                    <strong>Total:</strong> ${booking.total}
                  </p>

                  <p className="mb-2">
                    <strong>Payment:</strong>{" "}
                    {booking.paymentMethod === "card"
                      ? "Visa / Mastercard (demo)"
                      : "Cash at pickup"}
                  </p>

                  <span className="badge bg-success mb-3">
                    {booking.status}
                  </span>

                  <button
                    className="btn btn-outline-danger w-100"
                    onClick={() => cancelBooking(booking.id)}>
                    Cancel Booking
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyBookings;
