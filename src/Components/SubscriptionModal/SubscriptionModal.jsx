import React, { useState } from "react";
import "./SubscriptionModal.css";

const SubscriptionModal = () => {
  const [email, setEmail] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Email submitted:", email);
      alert("تم التسجيل بنجاح!");
      setEmail("");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button
          className="close-btn"
          onClick={() => setIsOpen(false)}
          aria-label="Close"
        >
          ×
        </button>

        <div className="modal-content">
          {/* قسم الصورة */}
          <div className="image-section">
            <img className="model-image" src="/img/man122.png" alt="" />
          </div>

          {/* قسم النموذج */}
          <div className="form-section">
            <h1 className="discount-text">10% OFF</h1>
            <h2 className="subscribers-text">FOR SUBSCRIBERS ONLY!</h2>

            <div className="form-container">
              <input
                type="email"
                className="email-input"
                placeholder="inter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="send-btn" onClick={handleSubmit}>
                SEND
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
