import { useState } from 'react'
import './Cart.css'

function Cart({ cartItems, onRemoveItem, onIncreaseQuantity, onDecreaseQuantity, onCheckout, onClose }) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
  }

  const subtotal = parseFloat(calculateTotal())
  const tax = (subtotal * 0.05).toFixed(2)
  const finalTotal = (subtotal + parseFloat(tax)).toFixed(2)

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <div className="cart-title">
            <h2>🛒 Shopping Cart</h2>
            <p className="cart-count">{cartItems.length} items</p>
          </div>
          <button className="cart-close" onClick={onClose} title="Close cart">
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <h4>{item.product.name}</h4>
                    <p className="item-category">{item.product.category}</p>
                  </div>
                  
                  <div className="item-quantity">
                    <button 
                      className="qty-btn decrease-btn"
                      onClick={() => onDecreaseQuantity(item.id)}
                      title="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      className="qty-btn increase-btn"
                      onClick={() => onIncreaseQuantity(item.id)}
                      title="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="item-price">
                    <span className="price">₹{(item.price * item.quantity).toFixed(2)}</span>
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      title="Remove item"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row tax">
                <span>Tax (5%):</span>
                <span>₹{tax}</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount:</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button 
                className="checkout-btn"
                onClick={() => onCheckout(finalTotal)}
              >
                💳 Proceed to Checkout
              </button>
              <button 
                className="continue-shopping-btn"
                onClick={() => window.location.href = '#'}
              >
                ← Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart