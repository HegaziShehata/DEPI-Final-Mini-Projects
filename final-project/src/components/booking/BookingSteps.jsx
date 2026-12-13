import React from "react";

function BookingSteps({ currentStep }) {
  const steps = ["Car Details", "Personal Info", "Confirmation"];
  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;
  return (
    <div className="booking-road">
      <div className="road-track">
        <i style={{ width: `${progress}%` }} />
        <span className="road-car" style={{ left: `${progress}%` }}>
          <i className="fa-solid fa-car-side" />
        </span>
      </div>
      <div className="road-stops">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`road-stop${currentStep >= index + 1 ? " done" : ""}${currentStep === index + 1 ? " current" : ""}`}>
            <span>
              {currentStep > index + 1 ? (
                <i className="fa-solid fa-check" />
              ) : (
                index + 1
              )}
            </span>
            <small>{step}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingSteps;
