import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <span className="empty-cart-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  // Calculate savings from sale items
  const getTotalSavings = () => {
    return cartItems.reduce((savings, item) => {
      if (item.compareAtPrice && item.compareAtPrice > item.price) {
        return savings + ((item.compareAtPrice - item.price) * item.quantity);
      }
      return savings;
    }, 0);
  };

  const totalSavings = getTotalSavings();

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <button onClick={clearCart} className="btn btn-clear">
          Clear Cart
        </button>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cartItems.map(item => {
            const isOnSale = item.compareAtPrice && item.compareAtPrice > item.price;
            const maxQuantity = item.stock || 99;
            
            return (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.images?.[0] || 'https://via.placeholder.com/100x100?text=No+Image'} 
                  alt={item.name}
                  className="cart-item-image"
                />
                
                <div className="cart-item-details">
                  <Link to={`/products/${item.id}`} className="cart-item-name">
                    {item.name}
                  </Link>
                  <div className="cart-item-pricing">
                    <span className="cart-item-price">${item.price?.toFixed(2)}</span>
                    {isOnSale && (
                      <span className="cart-item-compare-price">${item.compareAtPrice?.toFixed(2)}</span>
                    )}
                  </div>
                  {item.specifications && (
                    <p className="cart-item-specs">
                      {Object.entries(item.specifications).slice(0, 2).map(([key, value]) => (
                        <span key={key}>{value}</span>
                      )).reduce((prev, curr, i) => i === 0 ? [curr] : [...prev, ' • ', curr], [])}
                    </p>
                  )}
                </div>

                <div className="cart-item-quantity">
                  <button 
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= maxQuantity}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button 
                  className="btn-remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          {totalSavings > 0 && (
            <div className="summary-row savings">
              <span>You Save</span>
              <span>-${totalSavings.toFixed(2)}</span>
            </div>
          )}
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <button className="btn btn-checkout">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
