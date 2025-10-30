import React from "react";
import "./CartItem.css";
import { FaTrashAlt } from "react-icons/fa";
import { useCart } from "../21-CartContext/CartContext";

const CartItem = ({ item }) => {
  const { removeFromCart, updateQty } = useCart();

  return (
    <div className="cart-item">
      {/* product image */}
      <div className="cart-item-img">
        <img src={item.img || item.image} alt={item.name} />
      </div>

      {/* content */}
      <div className="cart-item-info">
        <div className="cart-item-top">
          <p className="cart-item-name">{item.name}</p>
          <button
            className="cart-item-remove"
            onClick={() => removeFromCart(item.id)}
          >
            <FaTrashAlt />
          </button>
        </div>

        <p className="cart-item-meta">
          {item.size} | {item.color}
        </p>

        <div className="cart-item-price-row">
          <div className="cart-item-prices">
            <span className="old-price">${(item.price * 1.3).toFixed(2)}</span>
            <span className="new-price">${(item.price * item.qty).toFixed(2)}</span>
          </div>

          <div className="cart-item-qty">
            <button onClick={() => updateQty(item.id, "dec")}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.id, "inc")}>+</button>
          </div>
        </div>

        <p className="cart-item-discount">(30% Off)</p>
      </div>
    </div>
  );
};

export default CartItem;
