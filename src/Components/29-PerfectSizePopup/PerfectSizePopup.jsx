import React from "react";
import "./PerfectSizePopup.css";

const PerfectSizePopup = ({ size = "M", onClose, onAddToCart }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-box">
        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        {/* Title */}
        <h2 className="popup-title">YOUR PERFECT SIZE IS {size}</h2>

        {/* Product Image */}
        <div className="image-wrapper">
          <img
            src="/img/popman.png"
            alt="Perfect size outfit"
            className="product-image"
          />
        </div>

        {/* Add to Cart Button */}
        <button className="add-to-cart-btn" onClick={onAddToCart}>
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default PerfectSizePopup;
