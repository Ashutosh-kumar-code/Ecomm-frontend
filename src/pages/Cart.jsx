import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCart, removeFromCart, updateCartItem, clearCart } from '../services/cartService';
import { ShoppingCart, Trash2, Plus, Minus, Package, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await getCart();
      setCart(response.cart);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      setCart({ items: [], totalAmount: 0, totalItems: 0 });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    // Optimistic update - update UI immediately
    const updatedCart = { ...cart };
    const itemIndex = updatedCart.items.findIndex(item => item.product === productId);
    
    if (itemIndex > -1) {
      updatedCart.items.splice(itemIndex, 1);
      // Recalculate totals
      updatedCart.totalItems = updatedCart.items.reduce((sum, item) => sum + item.quantity, 0);
      updatedCart.totalAmount = updatedCart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      setCart(updatedCart);
    }

    try {
      await removeFromCart(productId);
      // API call succeeded, keep the optimistic update
    } catch (error) {
      console.error('Failed to remove item:', error);
      // Revert to original cart if API call fails
      await fetchCart();
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    // Optimistic update - update UI immediately
    const updatedCart = { ...cart };
    const itemIndex = updatedCart.items.findIndex(item => item.product === productId);
    
    if (itemIndex > -1) {
      const oldQuantity = updatedCart.items[itemIndex].quantity;
      const oldItemTotal = updatedCart.items[itemIndex].price * oldQuantity;
      const newItemTotal = updatedCart.items[itemIndex].price * quantity;
      
      // Update the item
      updatedCart.items[itemIndex].quantity = quantity;
      
      // Recalculate totals
      updatedCart.totalItems = updatedCart.items.reduce((sum, item) => sum + item.quantity, 0);
      updatedCart.totalAmount = updatedCart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      setCart(updatedCart);
    }

    try {
      await updateCartItem(productId, quantity);
      // API call succeeded, keep the optimistic update
    } catch (error) {
      console.error('Failed to update quantity:', error);
      // Revert to original cart if API call fails
      await fetchCart();
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      await fetchCart();
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  };

  if (loading) {
    return (
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 18, color: '#8D6E63' }}>Loading cart...</div>
      </div>
    );
  }

  const { items = [], totalAmount = 0, totalItems = 0 } = cart || {};
  const shipping = cart.totalAmount > 75 ? 0 : 9.99;
  const tax = (cart.totalAmount * 0.1).toFixed(2);
  const total = (cart.totalAmount + shipping + Number(tax)).toFixed(2);

  if (items.length === 0) {
    return (
      <div style={{ maxWidth: 600, margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: 'linear-gradient(135deg, #EFEBE9, #D7CCC8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
        }}>
          <ShoppingBag size={40} color="#8D6E63" />
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#3E2723', marginBottom: 12 }}>Your cart is empty</h2>
        <p style={{ color: '#8D6E63', marginBottom: 32, lineHeight: 1.6 }}>
          Looks like you haven't added anything yet. Explore our premium collection!
        </p>
        <Link to="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: '#3E2723', color: '#F5F5DC',
          padding: '13px 28px', borderRadius: 50, fontWeight: 700,
          textDecoration: 'none', fontSize: 14,
        }}>
          <ShoppingCart size={16} /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 36 }}>
        <button onClick={() => navigate(-1)} style={{
          background: 'white', border: '1px solid rgba(141,110,99,0.2)',
          borderRadius: 10, padding: '8px 12px', cursor: 'pointer',
          display: 'flex', alignItems: 'center',
        }}>
          <ArrowLeft size={18} color="#5D4037" />
        </button>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#3E2723' }}>
          Your Cart <span style={{ color: '#8D6E63', fontWeight: 500, fontSize: 18 }}>({totalItems} items)</span>
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' }}>
        
        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {items.map(item => (
            <div key={item.product} style={{
              background: 'white', borderRadius: 20, padding: 20,
              display: 'flex', gap: 20, alignItems: 'center',
              border: '1px solid rgba(141,110,99,0.1)',
              boxShadow: '0 2px 12px rgba(62,39,35,0.06)',
            }}>
              <img src={item.image || 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800'} alt={item.name || 'Product'} style={{
                width: 90, height: 90, objectFit: 'cover', borderRadius: 12, flexShrink: 0,
              }} />
              <div style={{ flex: 1 }}>
                <Link to={`/product/${item.product}`} style={{ textDecoration: 'none' }}>
                  <h3 style={{ fontWeight: 700, color: '#3E2723', fontSize: 15, marginBottom: 4, cursor: 'pointer' }}>
                    {item.name || `Product ID: ${item.product}`}
                  </h3>
                </Link>
                <p style={{ color: '#8D6E63', fontSize: 13 }}>₹{item.price} each</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 0, border: '1.5px solid rgba(141,110,99,0.25)', borderRadius: 10, overflow: 'hidden',
                  }}>
                    <button
                      onClick={() => handleUpdateQuantity(item.product, Math.max(1, item.quantity - 1))}
                      style={{
                        background: 'transparent', border: 'none', padding: '6px 10px',
                        cursor: 'pointer', transition: 'all 0.2s',
                        display: 'flex', alignItems: 'center',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(141,110,99,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <Minus size={14} color="#5D4037" />
                    </button>
                    <span style={{ padding: '6px 12px', fontSize: 14, fontWeight: 600, color: '#3E2723', minWidth: '30px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleUpdateQuantity(item.product, item.quantity + 1)}
                      style={{
                        background: 'transparent', border: 'none', padding: '6px 10px',
                        cursor: 'pointer', transition: 'all 0.2s',
                        display: 'flex', alignItems: 'center',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(141,110,99,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <Plus size={14} color="#5D4037" />
                    </button>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.product)}
                    style={{
                      background: 'transparent', border: '1px solid rgba(211,47,47,0.3)', borderRadius: 8,
                      padding: '6px 12px', cursor: 'pointer', transition: 'all 0.2s',
                      display: 'flex', alignItems: 'center', gap: 6,
                      color: '#d32f2f', fontSize: 13, fontWeight: 500,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(211,47,47,0.05)'; e.currentTarget.style.borderColor = 'rgba(211,47,47,0.5)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(211,47,47,0.3)'; }}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#3E2723' }}>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{
          background: 'white', borderRadius: 24, padding: 28,
          border: '1px solid rgba(141,110,99,0.12)',
          boxShadow: '0 4px 24px rgba(62,39,35,0.08)',
          position: 'sticky', top: 100,
        }}>
          <h2 style={{ fontWeight: 800, fontSize: 18, color: '#3E2723', marginBottom: 24 }}>Order Summary</h2>
          
          {[
            { label: 'Subtotal', value: `₹${totalAmount.toFixed(2)}` },
            { label: 'Shipping', value: shipping === 0 ? 'Free 🎉' : `₹${shipping}` },
            { label: 'Tax (10%)', value: `₹${tax}` },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ color: '#8D6E63', fontSize: 14 }}>{row.label}</span>
              <span style={{ fontWeight: 600, color: '#3E2723', fontSize: 14 }}>{row.value}</span>
            </div>
          ))}
          
          <div style={{ borderTop: '1.5px solid rgba(141,110,99,0.15)', margin: '20px 0', paddingTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 800, fontSize: 16, color: '#3E2723' }}>Total</span>
              <span style={{ fontWeight: 900, fontSize: 20, color: '#3E2723' }}>₹{total}</span>
            </div>
          </div>

          {shipping > 0 && (
            <div style={{ background: '#EFEBE9', borderRadius: 10, padding: '10px 14px', marginBottom: 20 }}>
              <p style={{ fontSize: 12, color: '#5D4037' }}>
                Add <strong>₹{(75 - totalAmount).toFixed(2)}</strong> more for <strong>free shipping!</strong>
              </p>
            </div>
          )}

          <Link to="/checkout" style={{
            display: 'block', textAlign: 'center',
            background: 'linear-gradient(135deg, #3E2723, #5D4037)',
            color: '#F5F5DC', padding: '15px', borderRadius: 14,
            fontWeight: 700, fontSize: 15, textDecoration: 'none',
            boxShadow: '0 6px 20px rgba(62,39,35,0.25)',
            transition: 'all 0.2s',
          }}>
            Proceed to Checkout →
          </Link>
          
          <button
            onClick={handleClearCart}
            style={{
              display: 'block', width: '100%', textAlign: 'center', marginTop: 12,
              background: 'transparent', color: '#d32f2f', fontSize: 13, fontWeight: 500,
              border: '1px solid rgba(211,47,47,0.3)', borderRadius: 8,
              padding: '10px', cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(211,47,47,0.05)'; e.currentTarget.style.borderColor = 'rgba(211,47,47,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(211,47,47,0.3)'; }}
          >
            Clear Cart
          </button>
          
          <Link to="/" style={{
            display: 'block', textAlign: 'center', marginTop: 12,
            color: '#8D6E63', fontSize: 13, textDecoration: 'none',
          }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
