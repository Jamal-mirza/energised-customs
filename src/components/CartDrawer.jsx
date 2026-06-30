import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQty, 
  onRemoveItem,
  onClearCart 
}) {
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'processing' | 'success'
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  // Constants
  const FREE_SHIPPING_THRESHOLD = 40;
  const SHIPPING_COST = 4.99;

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setCheckoutStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      const generatedId = `EC-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setCheckoutStep('success');
    }, 2000);
  };

  const handleCloseSuccess = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div className="cart-drawer-overlay" onClick={checkoutStep === 'processing' ? null : onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        
        {/* --- 1. CART VIEW --- */}
        {checkoutStep === 'cart' && (
          <>
            <div className="cart-header">
              <h2>
                <ShoppingBag size={20} />
                Shopping Cart
              </h2>
              <button className="btn-icon cart-close-btn" onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            {/* Shipping Progress Tracker */}
            {cartItems.length > 0 && (
              <div className="cart-free-shipping-tracker">
                <div className="free-shipping-message">
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Add <strong style={{ color: 'var(--brand-color)' }}>£{remainingForFreeShipping.toFixed(2)}</strong> more for <strong>FREE Next-Day Delivery</strong>!
                    </span>
                  ) : (
                    <span style={{ color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Sparkles size={14} />
                      Congratulations! You've unlocked <strong>FREE Next-Day Delivery</strong>!
                    </span>
                  )}
                </div>
                <div className="free-shipping-progress-bar">
                  <div 
                    className="free-shipping-progress-fill" 
                    style={{ 
                      width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                      backgroundColor: remainingForFreeShipping === 0 ? 'var(--success-color)' : 'var(--brand-color)'
                    }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="cart-items-container">
              {cartItems.length > 0 ? (
                cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} className="cart-item-image" />
                    
                    <div className="cart-item-info">
                      <h4 className="cart-item-title">{item.title}</h4>
                      <div className="cart-item-brand">{item.brand}</div>
                      
                      <div className="cart-item-qty-row">
                        {/* Quantity controls */}
                        <div className="quantity-selector">
                          <button 
                            className="qty-btn" 
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button 
                            className="qty-btn" 
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => onRemoveItem(item.id)} 
                          className="cart-item-remove"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-item-price">
                      £{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="cart-empty-state">
                  <ShoppingBag size={48} />
                  <h3>Your cart is empty</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Browse our parts catalog and add items to your cart to get started.
                  </p>
                  <button className="btn-primary btn" style={{ marginTop: '1rem' }} onClick={onClose}>
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Cart Summary & Checkout button */}
            {cartItems.length > 0 && (
              <div className="cart-summary-panel">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>£{subtotal.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>UK Next-Day Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`}</span>
                </div>
                <div className="cart-summary-row total">
                  <span>Total (inc. VAT)</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
                
                <button 
                  className="btn-primary btn" 
                  style={{ width: '100%', height: '48px', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
                  onClick={handleCheckout}
                >
                  Secure Checkout
                  <ArrowRight size={16} />
                </button>
                
                <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'center', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <ShieldCheck size={14} style={{ color: 'var(--success-color)' }} />
                  <span>Secure 256-bit SSL Encrypted Checkout</span>
                </div>
              </div>
            )}
          </>
        )}

        {/* --- 2. PROCESSING VIEW --- */}
        {checkoutStep === 'processing' && (
          <div className="checkout-success-container" style={{ height: '100%' }}>
            <div className="loading-spinner-small" style={{ width: '48px', height: '48px', borderWidth: '4px' }} />
            <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>Securing Transaction...</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Please do not refresh this page. Communicating with secure payment gateway...
            </p>
          </div>
        )}

        {/* --- 3. SUCCESS VIEW --- */}
        {checkoutStep === 'success' && (
          <div className="checkout-success-container" style={{ height: '100%' }}>
            <div className="checkout-success-icon">
              <ShieldCheck size={40} />
            </div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--success-color)' }}>Order Confirmed!</h2>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Order Reference: <strong style={{ color: 'var(--text-primary)' }}>{orderId}</strong>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '300px' }}>
              Thank you for shopping with **Energized Customs**. A confirmation email has been sent. Your order will be dispatched shortly.
            </p>
            
            <div style={{ width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Estimated Delivery:</span>
                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>Tomorrow (via DPD)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Tracking Number:</span>
                <span style={{ color: 'var(--brand-color)', cursor: 'pointer', textDecoration: 'underline' }}>DPD-9482018</span>
              </div>
            </div>

            <button 
              className="btn-primary btn" 
              style={{ width: '100%', marginTop: '2rem' }}
              onClick={handleCloseSuccess}
            >
              Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
