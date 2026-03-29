import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, ShoppingBag, Clock, CheckCircle, Truck } from 'lucide-react';
import axios from 'axios';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: '#F59E0B', bg: '#FEF3C7', icon: Clock },
  processing: { label: 'Processing', color: '#3B82F6', bg: '#EFF6FF', icon: Package },
  shipped: { label: 'Shipped', color: '#8B5CF6', bg: '#F5F3FF', icon: Truck },
  delivered: { label: 'Delivered', color: '#10B981', bg: '#ECFDF5', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: '#EF4444', bg: '#FEF2F2', icon: null },
};

const FALLBACK_ORDERS = [
  {
    _id: 'ORD-001',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'shipped',
    totalPrice: 344,
    items: [
      { _id: '1', name: 'Leather Accent Chair', quantity: 1, price: 269, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=200&q=80' },
      { _id: '3', name: 'Minimalist Wood Watch', quantity: 1, price: 75, image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=200&q=80' },
    ],
  },
  {
    _id: 'ORD-002',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'delivered',
    totalPrice: 68,
    items: [
      { _id: '4', name: 'Almond Skin Serum', quantity: 1, price: 68, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80' },
    ],
  },
];

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = cfg.icon;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: cfg.bg, color: cfg.color,
      padding: '4px 12px', borderRadius: 20,
      fontSize: 12, fontWeight: 700,
    }}>
      {Icon && <Icon size={12} />}
      {cfg.label}
    </span>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5001/api/v1/orders', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => { setOrders(res.data?.orders || res.data || []); setLoading(false); })
      .catch(() => { setOrders(FALLBACK_ORDERS); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div style={{ maxWidth: 800, margin: '60px auto', padding: '0 24px' }}>
        <div className="skeleton" style={{ height: 32, width: 200, marginBottom: 32 }} />
        {[1, 2].map(i => (
          <div key={i} className="skeleton" style={{ height: 120, borderRadius: 20, marginBottom: 16 }} />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div style={{ maxWidth: 560, margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: 'linear-gradient(135deg, #EFEBE9, #D7CCC8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
        }}>
          <ShoppingBag size={40} color="#8D6E63" />
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#3E2723', marginBottom: 12 }}>No orders yet</h2>
        <p style={{ color: '#8D6E63', marginBottom: 32, lineHeight: 1.6 }}>
          You haven't placed any orders. Explore our premium collection and find something you'll love!
        </p>
        <Link to="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: '#3E2723', color: '#F5F5DC',
          padding: '13px 28px', borderRadius: 50, fontWeight: 700,
          textDecoration: 'none', fontSize: 14,
        }}>
          <ShoppingBag size={16} /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 24px 80px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 900, color: '#3E2723', letterSpacing: '-0.5px', marginBottom: 8 }}>
        My Orders
      </h1>
      <p style={{ color: '#8D6E63', fontSize: 14, marginBottom: 36 }}>
        {orders.length} order{orders.length !== 1 ? 's' : ''} placed
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {orders.map(order => {
          const isOpen = expanded === order._id;
          const date = new Date(order.createdAt).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric',
          });

          return (
            <div
              key={order._id}
              style={{
                background: 'white', borderRadius: 20,
                border: '1px solid rgba(141,110,99,0.12)',
                boxShadow: isOpen
                  ? '0 8px 32px rgba(62,39,35,0.1)'
                  : '0 2px 12px rgba(62,39,35,0.06)',
                overflow: 'hidden',
                transition: 'box-shadow 0.3s',
              }}
            >
              {/* Order Header */}
              <button
                onClick={() => setExpanded(isOpen ? null : order._id)}
                style={{
                  width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                  padding: '20px 24px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: 'linear-gradient(135deg, #EFEBE9, #D7CCC8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Package size={20} color="#5D4037" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: '#3E2723', fontSize: 15 }}>
                      Order #{order._id}
                    </div>
                    <div style={{ color: '#8D6E63', fontSize: 12, marginTop: 3 }}>{date}</div>
                  </div>
                  <StatusBadge status={order.status || 'pending'} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
                  <span style={{ fontWeight: 900, fontSize: 18, color: '#3E2723' }}>
                    ${Number(order.totalPrice).toFixed(2)}
                  </span>
                  <ChevronRight
                    size={18} color="#8D6E63"
                    style={{ transition: 'transform 0.25s', transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
                  />
                </div>
              </button>

              {/* Order Items (expanded) */}
              {isOpen && (
                <div style={{ borderTop: '1px solid rgba(141,110,99,0.1)', padding: '20px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                    {(order.items || []).map((item, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 14,
                        background: '#FAFAF5', borderRadius: 14, padding: 14,
                      }}>
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: 64, height: 64, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                          />
                        )}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, color: '#3E2723', fontSize: 14 }}>{item.name}</div>
                          <div style={{ color: '#8D6E63', fontSize: 12, marginTop: 3 }}>Qty: {item.quantity}</div>
                        </div>
                        <div style={{ fontWeight: 800, color: '#3E2723', fontSize: 15 }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tracking hint */}
                  {(order.status === 'shipped' || order.status === 'processing') && (
                    <div style={{
                      background: 'linear-gradient(135deg, #EFEBE9, #F5F5DC)',
                      borderRadius: 12, padding: '14px 18px',
                      display: 'flex', alignItems: 'center', gap: 10,
                    }}>
                      <Truck size={18} color="#5D4037" />
                      <div>
                        <div style={{ fontWeight: 700, color: '#3E2723', fontSize: 13 }}>Your order is on its way!</div>
                        <div style={{ color: '#8D6E63', fontSize: 12, marginTop: 2 }}>
                          Estimated delivery: 2–4 business days
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: 48 }}>
        <Link to="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          color: '#5D4037', fontSize: 14, textDecoration: 'none', fontWeight: 600,
        }}>
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}
