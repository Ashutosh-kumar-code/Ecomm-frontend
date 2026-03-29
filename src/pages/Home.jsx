import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, ChevronRight, Zap, Shield, Truck, RotateCcw } from 'lucide-react';
import { addToCart as addToCartAPI } from '../services/cartService';
import axios from 'axios';

const FALLBACK_PRODUCTS = [
  { _id: '1', name: 'Leather Accent Chair', price: 299, discount: 10, category: 'Furniture', ratings: 4.8, brand: 'Artisan', images: ['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80'] },
  { _id: '2', name: 'Ceramic Pour Over Set', price: 45, discount: 5, category: 'Home', ratings: 4.5, brand: 'BrewCo', images: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80'] },
  { _id: '3', name: 'Minimalist Wood Watch', price: 125, discount: 15, category: 'Accessories', ratings: 4.9, brand: 'Woodcraft', images: ['https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80'] },
  { _id: '4', name: 'Almond Skin Serum', price: 68, discount: 0, category: 'Beauty', ratings: 4.7, brand: 'GlowLab', images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80'] },
  { _id: '5', name: 'Linen Throw Pillow', price: 38, discount: 8, category: 'Home', ratings: 4.3, brand: 'Cozycraft', images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'] },
  { _id: '6', name: 'Walnut Serving Board', price: 55, discount: 0, category: 'Kitchen', ratings: 4.6, brand: 'WoodWorks', images: ['https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80'] },
  { _id: '7', name: 'Boho Macramé Wall Art', price: 85, discount: 12, category: 'Decor', ratings: 4.4, brand: 'ThreadArt', images: ['https://images.unsplash.com/photo-1596900779744-2bdc4a90509a?w=600&q=80'] },
  { _id: '8', name: 'Suede Ankle Boots', price: 149, discount: 20, category: 'Clothing', ratings: 4.8, brand: 'StepElite', images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80'] },
];

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Sports', 'Home', 'Accessories', 'Beauty', 'Kitchen'];

const FEATURES = [
  { icon: Truck, label: 'Free Shipping', sub: 'On orders over $75' },
  { icon: RotateCcw, label: 'Free Returns', sub: '30 day return policy' },
  { icon: Shield, label: 'Secure Payment', sub: '256-bit SSL encrypted' },
  { icon: Zap, label: 'Fast Delivery', sub: '2-day express shipping' },
];

function StarRating({ value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={13}
          fill={i <= Math.round(value) ? '#B8860B' : 'none'}
          color={i <= Math.round(value) ? '#B8860B' : '#ccc'}
        />
      ))}
      <span style={{ fontSize: 12, color: '#8D6E63', marginLeft: 4, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function ProductCard({ product, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const discounted = product.discount > 0
    ? (product.price * (1 - product.discount / 100)).toFixed(0)
    : null;

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await addToCartAPI(product._id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      // Show user-friendly message instead of alert
      if (error.message.includes('Please login')) {
        // Could redirect to login or show login modal
        window.location.href = '/login';
      }
    }
  };

  return (
    <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
      <div
        className={`animate-fade-in-up stagger-${(delay % 4) + 1}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: 'white',
          borderRadius: 20,
          overflow: 'hidden',
          border: '1px solid rgba(141,110,99,0.12)',
          transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: hovered ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
          boxShadow: hovered
            ? '0 20px 40px rgba(62,39,35,0.14)'
            : '0 2px 12px rgba(62,39,35,0.06)',
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', height: 240, overflow: 'hidden', background: '#f7f3ee' }}>
          <img
            src={product.images && product.images[0] ? product.images[0] : 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800'}
            alt={product.name}
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800';
            }}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.6s ease',
              transform: hovered ? 'scale(1.08)' : 'scale(1)',
            }}
          />

          {/* Discount Badge */}
          {product.discount > 0 && (
            <div style={{
              position: 'absolute', top: 12, left: 12,
              background: 'linear-gradient(135deg, #3E2723, #5D4037)',
              color: 'white', fontSize: 11, fontWeight: 700,
              padding: '4px 10px', borderRadius: 20,
            }}>
              -{product.discount}%
            </div>
          )}

          {/* Add to Cart Button */}
          <button
            onClick={handleAdd}
            style={{
              position: 'absolute', bottom: 12, right: 12,
              background: added ? '#5D4037' : 'white',
              color: added ? 'white' : '#3E2723',
              border: 'none', borderRadius: 12, cursor: 'pointer',
              padding: '8px 14px',
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 12, fontWeight: 600,
              transition: 'all 0.25s',
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(8px)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          >
            <ShoppingCart size={14} />
            {added ? 'Added!' : 'Add to Cart'}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: '16px 20px 20px' }}>
          <div style={{ fontSize: 10, color: '#8D6E63', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
            {product.category} · {product.brand}
          </div>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#3E2723', marginBottom: 8, lineHeight: 1.3 }}>
            {product.name}
          </h3>
          <StarRating value={product.ratings} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#3E2723' }}>
              ₹{discounted || product.price}
            </span>
            {discounted && (
              <span style={{ fontSize: 13, color: '#8D6E63', textDecoration: 'line-through' }}>
                ₹{product.price}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    axios.get('http://localhost:5000/api/v1/products')
      .then(res => { setProducts(res.data?.products || res.data || []); setLoading(false); })
      .catch(() => { setProducts(FALLBACK_PRODUCTS); setLoading(false); });
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

      {/* ───── HERO ───── */}
      <div style={{
        position: 'relative', borderRadius: 28, overflow: 'hidden',
        marginBottom: 64, marginTop: 12,
        minHeight: 420,
      }}>
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
          alt="Hero"
          style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(120deg, rgba(62,39,35,0.88) 0%, rgba(93,64,55,0.55) 60%, transparent 100%)',
          display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 56px',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(245,245,220,0.15)', backdropFilter: 'blur(8px)',
            color: '#F5F5DC', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em',
            padding: '5px 14px', borderRadius: 50, marginBottom: 20, width: 'fit-content',
            border: '1px solid rgba(245,245,220,0.2)',
          }}>
            ✦ NEW ARRIVALS 2026
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 900,
            color: '#F5F5DC', lineHeight: 1.1, letterSpacing: '-1px', marginBottom: 18,
          }}>
            Experience<br />Luxury Living.
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(245,245,220,0.8)', maxWidth: 380, lineHeight: 1.7, marginBottom: 32 }}>
            Handpicked premium essentials for your elevated lifestyle — crafted with intention.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: '#F5F5DC', color: '#3E2723',
                border: 'none', borderRadius: 50,
                padding: '13px 28px', fontWeight: 700, fontSize: 14,
                cursor: 'pointer', transition: 'all 0.25s',
                display: 'flex', alignItems: 'center', gap: 6,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#F5F5DC'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Shop Collection <ChevronRight size={16} />
            </button>
            <button style={{
              background: 'transparent', color: '#F5F5DC',
              border: '1.5px solid rgba(245,245,220,0.4)', borderRadius: 50,
              padding: '13px 28px', fontWeight: 600, fontSize: 14,
              cursor: 'pointer', transition: 'all 0.25s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,245,220,0.8)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(245,245,220,0.4)'}
            >
              View Lookbook
            </button>
          </div>
        </div>
      </div>

      {/* ───── FEATURE BADGES ───── */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16, marginBottom: 64,
      }}>
        {FEATURES.map(({ icon: Icon, label, sub }) => (
          <div key={label} style={{
            background: 'white', borderRadius: 16, padding: '20px 24px',
            border: '1px solid rgba(141,110,99,0.12)',
            display: 'flex', alignItems: 'center', gap: 16,
            boxShadow: '0 2px 8px rgba(62,39,35,0.05)',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: 'linear-gradient(135deg, #EFEBE9, #D7CCC8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={20} color="#5D4037" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: '#3E2723' }}>{label}</div>
              <div style={{ fontSize: 12, color: '#8D6E63', marginTop: 2 }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ───── PRODUCTS ───── */}
      <div id="products-section">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#3E2723', letterSpacing: '-0.5px' }}>Trending Arrivals</h2>
            <p style={{ color: '#8D6E63', fontSize: 14, marginTop: 4 }}>{filtered.length} products found</p>
          </div>

          {/* Category Filter */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: '7px 16px', borderRadius: 50, fontWeight: 500, fontSize: 13, cursor: 'pointer',
                transition: 'all 0.2s', border: 'none',
                background: activeCategory === cat ? '#3E2723' : 'white',
                color: activeCategory === cat ? '#F5F5DC' : '#5D4037',
                boxShadow: activeCategory === cat
                  ? '0 4px 12px rgba(62,39,35,0.25)'
                  : '0 1px 4px rgba(62,39,35,0.08)',
                border: activeCategory === cat ? 'none' : '1px solid rgba(141,110,99,0.2)',
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i}>
                <div className="skeleton" style={{ height: 240, marginBottom: 12 }} />
                <div className="skeleton" style={{ height: 18, marginBottom: 8, width: '60%' }} />
                <div className="skeleton" style={{ height: 14, width: '80%' }} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24 }}>
            {filtered.map((product, i) => (
              <ProductCard key={product._id} product={product} delay={i} />
            ))}
          </div>
        )}
      </div>

      {/* ───── BANNER ───── */}
      <div style={{
        marginTop: 80, borderRadius: 24,
        background: 'linear-gradient(135deg, #3E2723 0%, #5D4037 50%, #8D6E63 100%)',
        padding: '56px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 32,
        boxShadow: '0 20px 60px rgba(62,39,35,0.2)',
      }}>
        <div>
          <h3 style={{ fontSize: 28, fontWeight: 800, color: '#F5F5DC', marginBottom: 10 }}>
            Get 20% Off Your First Order
          </h3>
          <p style={{ color: 'rgba(245,245,220,0.75)', fontSize: 15 }}>
            Join 50,000+ members and unlock exclusive deals
          </p>
        </div>
        <div style={{ display: 'flex', gap: 0, flexShrink: 0 }}>
          <input
            type="email"
            placeholder="Enter your email"
            style={{
              padding: '13px 20px',
              background: 'rgba(245,245,220,0.15)',
              border: '1px solid rgba(245,245,220,0.3)',
              borderRadius: '12px 0 0 12px',
              color: '#F5F5DC', fontSize: 14, outline: 'none', width: 240,
            }}
          />
          <button style={{
            background: '#F5F5DC', color: '#3E2723',
            border: 'none', borderRadius: '0 12px 12px 0',
            padding: '13px 24px', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          }}>
            Subscribe
          </button>
        </div>
      </div>
      <div style={{ height: 80 }} />
    </div>
  );
}
