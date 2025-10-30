import React, { useEffect, useRef, useState } from "react";
import "./spin-wheel.css";

const STORAGE_KEY = "spinwheel:lastShown";

const SpinWheel = () => {
  const [showWheel, setShowWheel] = useState(false);
  const [phone, setPhone] = useState("");
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);

  // يظهر كل 10 دقايق
  useEffect(() => {
    const frequencyMs = 0;
    const startDelayMs = 0;

    const shouldShowNow = () => {
      const last = localStorage.getItem(STORAGE_KEY);
      if (!last) return true;
      return Date.now() - Number(last) >= frequencyMs;
    };

    const tryShow = () => {
      if (shouldShowNow()) {
        setShowWheel(true);
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
      }
    };

    const timeout = setTimeout(tryShow, startDelayMs);
    const interval = setInterval(tryShow, frequencyMs);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setShowWheel(false);
    if (showWheel) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [showWheel]);

  const handleClose = () => setShowWheel(false);
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) handleClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    console.log("Phone submitted:", "+20" + phone);
    setShowWheel(false);
  };

  if (!showWheel) return null;

  return (
    <div
      className="wheel-overlay"
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
    >
      <div className="wheel-box" role="dialog" aria-modal="true">
        <button
          ref={closeBtnRef}
          className="close-btn"
          onClick={handleClose}
          aria-label="Close popup"
        >
          ×
        </button>

        {/* العجلة - نصفها برا الكرت ونصفها جواه */}
        <div className="wheel-area">
          <div className="wheel-viewport">
            <img src="/img/luck.svg" alt="Lucky Wheel" className="wheel-img" />
          </div>
        </div>

        {/* النص والفورم */}
        <div className="card-content">
          <h2 className="wheel-title">ENJOY EXTRA DISCOUNTS</h2>
          <p className="wheel-sub">
            SPIN AND WIN
            <br /> ON SELECTED ITEMS
          </p>

          <form onSubmit={handleSubmit} className="wheel-form">
            <div className="input-wrap">
              <div className="code-box">
                <span className="country">(20+)</span>
                <span className="country-name">EG</span>
              </div>
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <button type="submit" className="spin-btn">
              SPIN TO WIN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SpinWheel;
