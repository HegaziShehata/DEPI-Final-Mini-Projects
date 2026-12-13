import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const trip = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      trip.current?.style.setProperty(
        "--p",
        max > 0 ? window.scrollY / max : 0,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container navbar-inner">
          <NavLink
            className="navbar-brand brand-lockup"
            to="/home"
            onClick={closeMenu}
            aria-label="DriveNow Mercedes home">
            <span className="brand-star" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" />
                <path d="M50 7v43L25 82M50 50l25 32" />
              </svg>
            </span>
            <span className="brand-name">
              Drive<span>Now</span>
              <small> MERCEDES COLLECTION</small>
            </span>
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>

          <div className={`navbar-collapse${menuOpen ? " show" : ""}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <NavLink
                  end
                  className="nav-link"
                  to="/home"
                  onClick={closeMenu}>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/cars" onClick={closeMenu}>
                  Cars
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/brands" onClick={closeMenu}>
                  Brands
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/my-bookings"
                  onClick={closeMenu}>
                  My Orders
                </NavLink>
              </li>
              {!user ? (
                <>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link"
                      to="/login"
                      onClick={closeMenu}>
                      Login
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link register-link"
                      to="/register"
                      onClick={closeMenu}>
                      Register
                    </NavLink>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <button
                    className="nav-link signout-link"
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}>
                    Sign out
                  </button>
                </li>
              )}
              <li className="nav-item theme-item">
                <button
                  className="theme-toggle"
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
                  <span
                    className={theme === "light" ? "active" : ""}
                    aria-hidden="true">
                    ☼
                  </span>
                  <span
                    className={theme === "dark" ? "active" : ""}
                    aria-hidden="true">
                    ☾
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="trip-progress" ref={trip} aria-hidden="true">
        <span>
          <i className="fa-solid fa-car-side" />
        </span>
      </div>
    </header>
  );
}

export default Navbar;
