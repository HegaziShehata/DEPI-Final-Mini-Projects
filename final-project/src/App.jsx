import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home/Home";
import Cars from "./pages/Cars/Cars";
import CarDetails from "./pages/CarDetails/CarDetails";
import Booking from "./pages/Booking/Booking";
import MyBookings from "./pages/MyBookings/MyBookings";
import NotFound from "./pages/NotFound/NotFound";

import BookingProvider from "./context/BookingContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Login, Register } from "./pages/Auth";
import { Navigate } from "react-router-dom";
import Brands from "./pages/Brands";

function RequireAuth({ children }) {
  return useAuth().user ? children : <Navigate to="/" replace />;
}
function GuestOnly({ children }) {
  return useAuth().user ? <Navigate to="/home" replace /> : children;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <GuestOnly>
        <Login />
      </GuestOnly>
    ),
  },
  { path: "/login", element: <Navigate to="/" replace /> },
  {
    path: "/register",
    element: (
      <GuestOnly>
        <Register />
      </GuestOnly>
    ),
  },
  {
    element: (
      <RequireAuth>
        <MainLayout />
      </RequireAuth>
    ),
    children: [
      { path: "home", element: <Home /> },
      {
        path: "cars",
        element: <Cars />,
      },
      {
        path: "cars/:id",
        element: <CarDetails />,
      },
      {
        path: "booking/:id",
        element: (
          <RequireAuth>
            <Booking />
          </RequireAuth>
        ),
      },
      {
        path: "my-bookings",
        element: (
          <RequireAuth>
            <MyBookings />
          </RequireAuth>
        ),
      },
      { path: "brands", element: <Brands /> },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BookingProvider>
          <RouterProvider router={router} />
        </BookingProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
