import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const validEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

function AuthLayout({ children, title, description }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <main className="auth-page">
      <div className="auth-bg" />
      <div className="auth-sweep" />
      <button
        className="theme-toggle auth-theme"
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle dark and light mode">
        <span className={theme === "light" ? "active" : ""} aria-hidden="true">
          ☼
        </span>
        <span className={theme === "dark" ? "active" : ""} aria-hidden="true">
          ☾
        </span>
      </button>
      <section className="auth-card">
        <div className="auth-brand">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" />
            <path d="M50 7v43L25 82M50 50l25 32" />
          </svg>
          <span>
            Drive<b>Now</b>
          </span>
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </section>
      <div className="auth-tagline">
        <strong>Make the everyday extraordinary.</strong>
        <span>Reserve your Mercedes-Benz and take the long way home.</span>
      </div>
    </main>
  );
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const message = login(email, password);
    if (message) {
      setError(message);
      setSuccess("");
      return;
    }
    setError("");
    setSuccess("Login successful. Taking you to the collection…");
    window.setTimeout(() => navigate("/home", { replace: true }), 700);
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to book your Mercedes-Benz.">
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            required
          />
        </label>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        {success && (
          <p className="form-success" role="status">
            {success}
          </p>
        )}
        <button className="button-dark" type="submit">
          Login
        </button>
      </form>
      <div className="auth-switch">
        Don’t have an account? <Link to="/register">Create one</Link>
      </div>
    </AuthLayout>
  );
}

const emptyForm = {
  name: "",
  email: "",
  password: "",
  rePassword: "",
  phone: "",
};

export function Register() {
  const { register } = useAuth();
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSuccess("");
    if (name === "email" && validEmail(value.trim())) {
      const users = JSON.parse(localStorage.getItem("drivenow-users") || "[]");
      if (users.some((user) => user.email === value.trim().toLowerCase()))
        setErrors((current) => ({
          ...current,
          email: "This email is already registered.",
        }));
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    if (name === "email" && value && !validEmail(value.trim()))
      setErrors((current) => ({
        ...current,
        email: "Enter a valid email address.",
      }));
    if (name === "rePassword" && value && value !== formData.password)
      setErrors((current) => ({
        ...current,
        rePassword: "Passwords do not match.",
      }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const email = formData.email.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem("drivenow-users") || "[]");
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Enter your name.";
    if (!validEmail(email)) nextErrors.email = "Enter a valid email address.";
    if (users.some((user) => user.email === email))
      nextErrors.email = "This email is already registered.";
    if (formData.password.length < 6)
      nextErrors.password = "Password must be at least 6 characters.";
    if (formData.password !== formData.rePassword)
      nextErrors.rePassword = "Passwords do not match.";
    if (!formData.phone.trim()) nextErrors.phone = "Enter your phone number.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const message = register(
      formData.name,
      email,
      formData.password,
      formData.phone,
    );
    if (message) {
      setErrors({ email: message });
      return;
    }
    setSuccess("Account created successfully. Taking you to Login…");
    window.setTimeout(() => navigate("/", { state: { email } }), 1200);
  }

  return (
    <AuthLayout
      title="Register"
      description="Create your account to book your next drive.">
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {errors.email && (
            <small className="field-error">{errors.email}</small>
          )}
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            minLength="6"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && (
            <small className="field-error">{errors.password}</small>
          )}
        </label>
        <label>
          Re-enter password
          <input
            name="rePassword"
            type="password"
            autoComplete="new-password"
            value={formData.rePassword}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {errors.rePassword && (
            <small className="field-error">{errors.rePassword}</small>
          )}
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          {errors.phone && (
            <small className="field-error">{errors.phone}</small>
          )}
        </label>
        {success && (
          <p className="form-success" role="status">
            {success}
          </p>
        )}
        <button className="button-dark" type="submit">
          Register
        </button>
      </form>
      <div className="auth-switch">
        Already have an account? <Link to="/">Login</Link>
      </div>
    </AuthLayout>
  );
}
