import React from "react";

function Loader() {
  return (
    <div className="loader-container" role="status">
      <svg className="wheel-loader" viewBox="0 0 100 100" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
        {[0, 72, 144, 216, 288].map((a) => (
          <rect
            key={a}
            x="47"
            y="10"
            width="6"
            height="34"
            rx="3"
            fill="currentColor"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="8" fill="currentColor" />
      </svg>
      <span className="visually-hidden">Loading...</span>
    </div>
  );
}

export default Loader;
