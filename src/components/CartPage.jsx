import React from "react";
import './CartPage.css'
const CartPage = ({ cartItems, onIncrease, onDecrease, onRemove, onClearCart, onClose }) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-page-header">
        <h1>Your Cart</h1>
        <button className="cart-close-btn" onClick={onClose}>✕</button>
      </div>

      {cartItems.length === 0 && <p className="cart-empty">Your cart is empty.</p>}

      <div className="cart-page-items">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.thumbnail} alt={item.title} className="cart-item-img" />

            <div className="cart-item-details">
              <p className="cart-item-title">{item.title}</p>
              <p className="cart-item-price">${item.price}</p>

              <div className="cart-item-qty">
                <button onClick={() => onDecrease(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => onIncrease(item.id)}>+</button>
              </div>
            </div>

            <button className="cart-item-remove" onClick={() => onRemove(item.id)}>
              🗑
            </button>
          </div>
        ))}
      </div>

      {cartItems.length > 0 && (
        <div className="cart-page-footer">
          <div className="cart-total">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
          <button className="cart-clear-btn" onClick={onClearCart}>
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;