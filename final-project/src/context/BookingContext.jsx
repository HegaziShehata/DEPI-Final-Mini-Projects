import React, { createContext, useState } from "react";

export const BookingContext = createContext();

function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem("bookings");
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  const addBooking = (booking) => {
    const updatedBookings = [...bookings, booking];

    setBookings(updatedBookings);

    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  };

  const cancelBooking = (id) => {
    const updatedBookings = bookings.filter((booking) => booking.id !== id);

    setBookings(updatedBookings);

    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export default BookingProvider;
