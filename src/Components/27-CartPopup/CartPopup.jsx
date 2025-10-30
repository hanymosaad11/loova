import React, { useState, useEffect } from "react";
import "./CartPopup.css";
import { useCart } from "../21-CartContext/CartContext";
import DeleteIcon from '@mui/icons-material/Delete';
import CartItem from "../27-CartPopup/CartItem";

export default function CartPopup({
  onClose = () => {},
  freeShippingThreshold = 50,
}) {
  const { cartItems, removeFromCart, updateQty } = useCart();

  const subtotal = cartItems.reduce((acc, it) => acc + it.price * it.qty, 0);
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeShippingThreshold) * 100 || 0);

  const [progress, setProgress] = useState(progressPct);

  useEffect(() => {
    setProgress(progressPct);
  }, [progressPct]);

  const handleDrag = (e) => {
    const bar = document.querySelector(".cp-progress-bar-bg");
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    let newX = e.clientX - rect.left;
    if (newX < 0) newX = 0;
    if (newX > rect.width) newX = rect.width;
    const newProgress = (newX / rect.width) * 100;
    setProgress(newProgress);
  };

  const startDrag = (e) => {
    e.preventDefault();
    document.addEventListener("mousemove", handleDrag);
    document.addEventListener("mouseup", stopDrag);
  };

  const stopDrag = () => {
    document.removeEventListener("mousemove", handleDrag);
    document.removeEventListener("mouseup", stopDrag);
  };


  return (
    <div className="cp-overlay" role="dialog">
      <aside className="cp-panel">
        <header className="cp-header">
          <h3 className="cp-title">Your Cart</h3>
          <p className="cp-sub">
            You are{" "}
            <strong className="cp-remaining">
              {remainingForFree.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </strong>{" "}
            LE away from free shipping
          </p>

          <div className="cp-progress-wrap">
            <div className="cp-progress-bar-bg">
              <div
                className="cp-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div
              className="cp-truck"
              style={{ left: `calc(${progress}% - 15px)` }}
              onMouseDown={startDrag}
            >
              <img src="/img/truck-fast-solid 1.svg" alt="truck" />
            </div>
          </div>

          <button className="cp-close" onClick={onClose}>✕</button>
        </header>

        <div className="cp-list">
          {cartItems.length === 0 ? (
            <div className="cp-empty">Your cart is empty</div>
          ) : (
            cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))
          )}
        </div>

        <footer className="cp-footer">
          <div className="cp-subtotal">
            <span>Subtotal ({cartItems.length} items)</span>
            <span className="cp-subtotal-amount">${subtotal.toFixed(2)}</span>
          </div>

          <div className="cp-cta">
            <button className="cp-checkout">PROCEED TO CHECKOUT</button>
            <button className="cp-view">VIEW CART</button>
          </div>

          <p className="cp-note">Psst, get it now before it sells out</p>
        </footer>
      </aside>
    </div>
  );
}
