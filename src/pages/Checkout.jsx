import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Truck, ArrowLeft, Check } from 'lucide-react';
import { getCart, clearCart } from '../services/cartService';
import { createOrder } from '../services/ordersService';
import { checkToken } from '../services/authService';

export default function Checkout() {
  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Success
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: ''
  });
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const cartData = await getCart();
      setCart(cartData.cart);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      setLoading(false);
    }
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePaymentSubmit = async () => {
    if (!address.fullName || !address.street || !address.city || !address.state || !address.zipCode) {
      alert('Please fill in all address fields');
      return;
    }

    // Check if token is valid before proceeding
    const isTokenValid = await checkToken();
    if (!isTokenValid) {
      alert('Your session has expired or is invalid. Please login again to continue.');
      navigate('/login');
      return;
    }

    setProcessing(true);

    try {
      // Check if cart data exists
      if (!cart || !cart.items || cart.items.length === 0) {
        alert('Your cart is empty. Please add items to cart first.');
        setProcessing(false);
        return;
      }

      // Create order data
      const orderData = {
        items: cart.items,
        totalAmount: cart.totalAmount,
        shippingAddress: address,
        paymentMethod: 'razorpay',
        status: 'pending'
      };

      console.log('Sending order data:', orderData);

      // Create order in backend
      const orderResponse = await createOrder(orderData);

      if (orderResponse.success) {
        // Initiate Razorpay payment
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_1DP5MMnL35AA0TL',
          amount: cart.totalAmount * 100, // Convert to paise
          currency: 'INR',
          name: 'E-Commerce Purchase',
          description: 'Order Payment',
          image: '/logo.png',
          order_id: orderResponse.order?.id,
          handler: function (response) {
            console.log('Payment successful:', response);
            alert('Payment successful! Order placed.');
            setStep(3);
            // Clear cart after successful payment
            setTimeout(() => {
              clearCart();
              navigate('/orders');
            }, 2000);
          },
          prefill: {
            name: address.fullName,
            email: address.email,
            contact: address.phone
          },
          notes: {
            address: `${address.street}, ${address.city}, ${address.state} ${address.zipCode}`
          },
          theme: {
            color: '#3E2723'
          },
          modal: {
            ondismiss: function() {
              console.log('Payment modal dismissed');
              setProcessing(false);
            }
          }
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      } else {
        alert(`Failed to create order: ${orderResponse.message || 'Unknown error'}`);
        setProcessing(false);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setProcessing(false);
      
      // Handle specific authentication errors
      if (error.message.includes('session has expired') || error.message.includes('expiring soon')) {
        alert('⏰ Session Expired: ' + error.message);
        setTimeout(() => {
          if (confirm('Would you like to login now to continue your purchase?')) {
            // Clear expired token and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');
          }
        }, 1000);
      } else if (error.message.includes('Authentication failed')) {
        alert('🔐 Authentication Failed: ' + error.message);
      } else if (error.response?.status === 401) {
        alert('🔐 Authentication Error: Please login again to continue.');
        setTimeout(() => {
          if (confirm('Would you like to login now?')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');
          }
        }, 1000);
      } else if (error.response?.data?.message) {
        alert(`❌ Checkout Failed: ${error.response.data.message}`);
      } else {
        alert(`❌ Checkout Failed: ${error.message}`);
      }
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5DC', padding: '32px' }}>
        <div style={{ textAlign: 'center', color: '#8D6E63' }}>
          <div style={{ width: 40, height: 40, border: '4px solid #3E2723', borderTop: '4px solid #F5F5DC', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
          <div style={{ marginTop: 16 }}>Processing checkout...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
        <button
          onClick={() => navigate('/cart')}
          style={{
            background: 'transparent',
            border: '1px solid rgba(141,110,99,0.2)',
            borderRadius: 10,
            padding: '10px 16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
        >
          <ArrowLeft size={20} color="#8D6E63" />
          Back to Cart
        </button>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#3E2723', margin: 0 }}>
          Checkout
        </h1>
      </div>

      {/* Progress Steps */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
        {[1, 2, 3].map((stepNumber) => (
          <div
            key={stepNumber}
            style={{
              display: 'flex',
              alignItems: 'center',
              margin: '0 16px',
              position: 'relative'
            }}
          >
            <div style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: stepNumber <= step ? 'linear-gradient(135deg, #3E2723, #5D4037)' : '#E0E0E0',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 16
            }}>
              {stepNumber}
            </div>
            {stepNumber < 3 && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 200,
                height: 2,
                background: '#3E2723',
                zIndex: -1
              }} />
            )}
            <div style={{
              marginLeft: 12,
              fontSize: 14,
              fontWeight: 600,
              color: stepNumber <= step ? '#3E2723' : '#8D6E63'
            }}>
              {stepNumber === 1 && 'Shipping Address'}
              {stepNumber === 2 && 'Payment'}
              {stepNumber === 3 && 'Order Complete'}
            </div>
          </div>
        ))}
      </div>

      {/* Checkout Content */}
      <div style={{ display: 'grid', gridTemplateColumns: step === 1 ? '1fr' : '2fr 1fr', gap: 32 }}>
        {/* Step 1: Address Form */}
        {step === 1 && (
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            border: '1px solid rgba(141,110,99,0.1)',
            boxShadow: '0 4px 20px rgba(62,39,35,0.08)'
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#3E2723', marginBottom: 24 }}>
              <MapPin size={20} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Shipping Address
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={address.fullName}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  Street Address *
                </label>
                <input
                  type="text"
                  name="street"
                  value={address.street}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="123 Main Street"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={address.city}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="New York"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={address.state}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="NY"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  ZIP Code *
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={address.zipCode}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="10001"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={address.phone}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={address.email}
                  onChange={handleAddressChange}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid rgba(141,110,99,0.2)',
                    borderRadius: 10,
                    fontSize: 16,
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  placeholder="john.doe@example.com"
                />
              </div>
            </div>

            <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between' }}>
              <button
                onClick={() => setStep(2)}
                disabled={!address.fullName || !address.street || !address.city || !address.state || !address.zipCode}
                style={{
                  background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                  color: '#F5F5DC',
                  border: 'none',
                  borderRadius: 10,
                  padding: '14px 24px',
                  cursor: address.fullName && address.street && address.city && address.state && address.zipCode ? 'pointer' : 'not-allowed',
                  fontSize: 14,
                  fontWeight: 600,
                  transition: 'all 0.2s'
                }}
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            border: '1px solid rgba(141,110,99,0.1)',
            boxShadow: '0 4px 20px rgba(62,39,35,0.08)'
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#3E2723', marginBottom: 24 }}>
              <CreditCard size={20} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Payment Information
            </h2>

            {/* Order Summary */}
            <div style={{
              background: 'linear-gradient(135deg, #F5F5F5, #E8F5E8)',
              borderRadius: 16,
              padding: 24,
              marginBottom: 24
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#3E2723', marginBottom: 16 }}>
                Order Summary
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, color: '#8D6E63' }}>Subtotal:</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#3E2723' }}>
                    ₹{cart?.totalAmount?.toFixed(2) || '0.00'}
                  </span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, color: '#8D6E63' }}>Shipping:</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#3E2723' }}>
                    {cart?.totalAmount > 75 ? 'FREE' : '₹9.99'}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, color: '#8D6E63' }}>Tax (10%):</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#3E2723' }}>
                    ₹{((cart?.totalAmount || 0) * 0.1).toFixed(2)}
                  </span>
                </div>

                <div style={{ 
                  height: 1, 
                  background: 'rgba(141,110,99,0.1)', 
                  margin: '16px 0' 
                }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, color: '#8D6E63' }}>Total:</span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: '#3E2723' }}>
                    ₹{((cart?.totalAmount || 0) * 1.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Address Display */}
            <div style={{
              background: 'white',
              borderRadius: 12,
              padding: 16,
              border: '1px solid rgba(141,110,99,0.1)'
            }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                <MapPin size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />
                Shipping Address
              </h4>
              <div style={{ fontSize: 13, color: '#5D4037', lineHeight: 1.5 }}>
                <p style={{ margin: 0 }}><strong>{address.fullName}</strong></p>
                <p style={{ margin: 0 }}>{address.street}</p>
                <p style={{ margin: 0 }}>{address.city}, {address.state} {address.zipCode}</p>
                <p style={{ margin: 0 }}>{address.phone}</p>
                <p style={{ margin: 0 }}>{address.email}</p>
              </div>
            </div>

            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between' }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(141,110,99,0.2)',
                  borderRadius: 10,
                  padding: '12px 20px',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 600
                }}
              >
                Back to Address
              </button>
              
              <button
                onClick={handlePaymentSubmit}
                disabled={processing}
                style={{
                  background: processing ? '#9E9E9E' : 'linear-gradient(135deg, #3E2723, #5D4037)',
                  color: '#F5F5DC',
                  border: 'none',
                  borderRadius: 10,
                  padding: '14px 24px',
                  cursor: processing ? 'not-allowed' : 'pointer',
                  fontSize: 14,
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                {processing ? (
                  <>
                    <div style={{
                      width: 16,
                      height: 16,
                      border: '2px solid #F5F5DC',
                      borderTop: '2px solid transparent',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard size={16} />
                    Pay with Razorpay
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 48,
            border: '1px solid rgba(141,110,99,0.1)',
            boxShadow: '0 4px 20px rgba(62,39,35,0.08)',
            textAlign: 'center'
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #4CAF50, #45A049)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 24
            }}>
              <Check size={40} color="white" />
            </div>
            
            <h2 style={{ fontSize: 24, fontWeight: 700, color: '#3E2723', marginBottom: 16 }}>
              Order Placed Successfully!
            </h2>
            
            <p style={{ fontSize: 16, color: '#5D4037', marginBottom: 32 }}>
              Thank you for your order. Your order has been confirmed and will be processed shortly.
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
              <button
                onClick={() => navigate('/orders')}
                style={{
                  background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                  color: '#F5F5DC',
                  border: 'none',
                  borderRadius: 10,
                  padding: '14px 24px',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 600
                }}
              >
                <Truck size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />
                View Orders
              </button>
              
              <button
                onClick={() => navigate('/products')}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(141,110,99,0.2)',
                  borderRadius: 10,
                  padding: '14px 24px',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 600
                }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
