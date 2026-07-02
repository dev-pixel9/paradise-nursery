import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, decreaseQuantity, clearCart } from '../redux/CartSlice';
import '../styles/CartItem.css';

const CartItem = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const handleRemove = (itemId) => {
    dispatch(removeFromCart(itemId));
  };

  const handleIncreaseQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    if (item) {
      dispatch(updateQuantity({ itemId, quantity: item.quantity + 1 }));
    }
  };

  const handleDecreaseQuantity = (itemId) => {
    dispatch(decreaseQuantity(itemId));
  };

  const handleCheckout = () => {
    alert('🚀 Coming Soon! Checkout feature will be available soon.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <p className="empty-message">Your cart is empty</p>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>🛒 Shopping Cart</h1>
      
      <div className="cart-content">
        <div className="cart-items-section">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="cart-item-row">
                  <td className="product-cell">
                    <div className="product-display">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="cart-product-image"
                      />
                      <div className="product-details">
                        <h3>{item.name}</h3>
                        <p className="category">{item.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="price-cell">
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="quantity-cell">
                    <div className="quantity-controls">
                      <button 
                        className="qty-btn"
                        onClick={() => handleDecreaseQuantity(item.id)}
                      >
                        −
                      </button>
                      <input 
                        type="text" 
                        value={item.quantity}
                        className="qty-input"
                        readOnly
                      />
                      <button 
                        className="qty-btn"
                        onClick={() => handleIncreaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="total-cell">
                    ${item.totalPrice.toFixed(2)}
                  </td>
                  <td className="action-cell">
                    <button 
                      className="delete-btn"
                      onClick={() => handleRemove(item.id)}
                      title="Remove from cart"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h2>Order Summary</h2>
            
            <div className="summary-row">
              <span>Items in Cart:</span>
              <span className="highlight">{totalQuantity}</span>
            </div>
            
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            
            <div className="summary-row">
              <span>Tax (estimated):</span>
              <span>${(totalPrice * 0.08).toFixed(2)}</span>
            </div>
            
            <hr className="divider" />
            
            <div className="summary-row total-row">
              <span>Total:</span>
              <span>${(totalPrice * 1.08).toFixed(2)}</span>
            </div>

            <button 
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

            <p className="coming-soon-msg">✨ Coming Soon! ✨</p>

            <Link to="/products" className="continue-shopping-link">
              ← Continue Shopping
            </Link>

            <button 
              className="clear-cart-btn"
              onClick={() => {
                if (window.confirm('Are you sure you want to clear the cart?')) {
                  dispatch(clearCart());
                }
              }}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;