import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { addToCart as addToCartAPI } from '../services/cartService';
import { ArrowLeft, Star, Truck, Shield, RotateCcw, Plus, Minus, Heart, ShoppingCart } from 'lucide-react';
import axios from 'axios';

const FALLBACK_PRODUCTS = [
  { _id: '1', name: 'Leather Accent Chair', price: 299, discount: 10, category: 'Furniture', ratings: 4.8, brand: 'Artisan', stock: 12, description: 'Elevate your living space with this handcrafted leather accent chair. Featuring premium full-grain leather upholstery and solid walnut legs, this chair combines timeless design with exceptional comfort. Perfect for reading nooks, home offices, or as a statement piece in your living room.', images: ['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80'] },
  { _id: '2', name: 'Ceramic Pour Over Set', price: 45, discount: 5, category: 'Home', ratings: 4.5, brand: 'BrewCo', stock: 34, description: 'Ritual meets craft with this artisan ceramic pour-over coffee set. Hand-thrown by master potters, each piece features a unique glaze pattern. Includes a pour-over dripper, server, and two matching mugs. Makes the perfect gift for discerning coffee lovers.', images: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80'] },
  { _id: '3', name: 'Minimalist Wood Watch', price: 125, discount: 15, category: 'Accessories', ratings: 4.9, brand: 'Woodcraft', stock: 8, description: 'Crafted from sustainably sourced sandalwood, this minimalist timepiece makes a bold yet understated statement. The Japanese quartz movement ensures precision timekeeping, while the engraved wooden case back adds a personal touch. Water-resistant up to 3ATM.', images: ['https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80'] },
  { _id: '4', name: 'Almond Skin Serum', price: 68, discount: 0, category: 'Beauty', ratings: 4.7, brand: 'GlowLab', stock: 50, description: 'Our cult-favorite almond brightening serum packed with vitamin C, hyaluronic acid, and cold-pressed almond oil. Visibly reduces fine lines in 4 weeks, deeply hydrates, and delivers a luminous glow. Suitable for all skin types, dermatologist tested, fragrance-free.', images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80'] },
  { _id: '5', name: 'Linen Throw Pillow', price: 38, discount: 8, category: 'Home', ratings: 4.3, brand: 'Cozycraft', stock: 22, description: 'Add a touch of organic luxury with this hand-woven stonewashed linen throw pillow. The natural fibers become softer with every wash, while the hidden zipper ensures easy care. Each pillow cover is unique, featuring the slight imperfections that characterize authentic handmade textiles.', images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'] },
  { _id: '6', name: 'Walnut Serving Board', price: 55, discount: 0, category: 'Kitchen', ratings: 4.6, brand: 'WoodWorks', stock: 15, description: 'This stunning end-grain walnut serving board is as functional as it is beautiful. Cut from a single piece of premium American black walnut, finished with food-safe mineral oil and beeswax. The end-grain surface is gentle on knives while the natural oils in the wood provide antimicrobial properties.', images: ['https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80'] },
  { _id: '7', name: 'Boho Macramé Wall Art', price: 85, discount: 12, category: 'Decor', ratings: 4.4, brand: 'ThreadArt', stock: 7, description: 'Transform any wall into a statement with this handcrafted macramé wall hanging. Made from 100% natural cotton rope, each piece is individually knotted by skilled artisans. The intricate pattern creates beautiful shadow play in natural light. Comes with a driftwood dowel and hanging cord.', images: ['https://images.unsplash.com/photo-1596900779744-2bdc4a90509a?w=800&q=80'] },
  { _id: '8', name: 'Suede Ankle Boots', price: 149, discount: 20, category: 'Clothing', ratings: 4.8, brand: 'StepElite', stock: 19, description: 'Step out in style with these artisan-crafted suede ankle boots. The genuine suede upper features hand-stitched detailing, while the cushioned leather insole provides all-day comfort. The block heel adds height without compromising stability. Available in desert sand and midnight brown.', images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80'] },
];

function StarRating({ value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={17}
          fill={i <= Math.round(value) ? '#B8860B' : 'none'}
          color={i <= Math.round(value) ? '#B8860B' : '#ccc'}
        />
      ))}
      <span style={{ fontSize: 14, color: '#8D6E63', marginLeft: 6, fontWeight: 600 }}>{value} / 5</span>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/v1/products/${id}`)
      .then(res => { setProduct(res.data?.product || res.data); setLoading(false); })
      .catch(() => {
        const fp = FALLBACK_PRODUCTS.find(p => p._id === id) || FALLBACK_PRODUCTS[0];
        setProduct(fp);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = async () => {
    try {
      for (let i = 0; i < qty; i++) {
        await addToCartAPI(product._id, 1);
      }
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      if (error.message.includes('Please login')) {
        window.location.href = '/login';
      }
      // Could show toast notification here
    }
  };

  if (loading) return (
    <div style={{ maxWidth: 1100, margin: '60px auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
      <div className="skeleton" style={{ height: 480, borderRadius: 24 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {[200, 120, 80, 160, 60].map((w, i) => (
          <div key={i} className="skeleton" style={{ height: 22, width: `${w}px` }} />
        ))}
      </div>
    </div>
  );

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '80px 24px', color: '#5D4037' }}>
      <h2>Product not found.</h2>
      <button onClick={() => navigate('/')} style={{ marginTop: 16, background: '#3E2723', color: '#F5F5DC', border: 'none', borderRadius: 50, padding: '12px 28px', cursor: 'pointer', fontWeight: 700 }}>
        ← Back to Shop
      </button>
    </div>
  );

  const discountedPrice = product.discount > 0
    ? (product.price * (1 - product.discount / 100)).toFixed(0)
    : null;

  const images = product.images?.length > 0 ? product.images : [
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80'
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 80px' }}>

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'white', border: '1px solid rgba(141,110,99,0.2)',
          borderRadius: 50, padding: '9px 20px', cursor: 'pointer',
          fontWeight: 600, fontSize: 13, color: '#5D4037', marginBottom: 36,
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#EFEBE9'}
        onMouseLeave={e => e.currentTarget.style.background = 'white'}
      >
        <ArrowLeft size={15} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>

        {/* ── IMAGE GALLERY ── */}
        <div>
          <div style={{
            borderRadius: 24, overflow: 'hidden', background: '#f7f3ee',
            position: 'relative', aspectRatio: '1 / 1',
            boxShadow: '0 20px 60px rgba(62,39,35,0.12)',
          }}>
            <img
              src={images[activeImg]}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }}
            />
            {product.discount > 0 && (
              <div style={{
                position: 'absolute', top: 18, left: 18,
                background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                color: 'white', fontSize: 12, fontWeight: 700,
                padding: '5px 14px', borderRadius: 20,
              }}>
                -{product.discount}% OFF
              </div>
            )}
          </div>
          {/* Thumbnails */}
          {images.length > 1 && (
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImg(i)}
                  style={{
                    width: 72, height: 72, borderRadius: 12, overflow: 'hidden', cursor: 'pointer',
                    border: i === activeImg ? '2.5px solid #3E2723' : '2px solid transparent',
                    opacity: i === activeImg ? 1 : 0.65, transition: 'all 0.2s',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── PRODUCT INFO ── */}
        <div>
          <div style={{ fontSize: 11, color: '#8D6E63', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
            {product.category} · {product.brand}
          </div>

          <h1 style={{ fontSize: 34, fontWeight: 900, color: '#3E2723', letterSpacing: '-0.5px', lineHeight: 1.2, marginBottom: 16 }}>
            {product.name}
          </h1>

          <StarRating value={product.ratings || 4.5} />

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, margin: '24px 0' }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: '#3E2723' }}>
              ₹{discountedPrice || product.price}
            </span>
            {discountedPrice && (
              <span style={{ fontSize: 20, color: '#BCAAA4', textDecoration: 'line-through' }}>
                ₹{product.price}
              </span>
            )}
            {discountedPrice && (
              <span style={{ fontSize: 13, fontWeight: 700, color: '#5D4037', background: '#EFEBE9', padding: '3px 10px', borderRadius: 20 }}>
                Save ₹{product.price - discountedPrice}
              </span>
            )}
          </div>

          {/* Stock */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: product.stock > 5 ? '#4CAF50' : '#FF9800' }} />
            <span style={{ fontSize: 13, color: '#5D4037', fontWeight: 600 }}>
              {product.stock > 5 ? 'In Stock' : `Only ${product.stock} left!`}
            </span>
          </div>

          {/* Description */}
          <p style={{ fontSize: 14.5, color: '#5D4037', lineHeight: 1.85, marginBottom: 32, maxWidth: 480 }}>
            {product.description || 'A premium quality product crafted for those who appreciate the finer things in life.'}
          </p>

          {/* Quantity + Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            {/* Qty Controls */}
            <div style={{
              display: 'flex', alignItems: 'center', border: '1.5px solid rgba(141,110,99,0.3)',
              borderRadius: 14, overflow: 'hidden',
            }}>
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', width: 42, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5D4037' }}
              >
                <Minus size={15} />
              </button>
              <span style={{ minWidth: 32, textAlign: 'center', fontWeight: 800, fontSize: 16, color: '#3E2723' }}>{qty}</span>
              <button
                onClick={() => setQty(q => Math.min(product.stock || 99, q + 1))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', width: 42, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5D4037' }}
              >
                <Plus size={15} />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              style={{
                flex: 1, background: added
                  ? 'linear-gradient(135deg, #4CAF50, #388E3C)'
                  : 'linear-gradient(135deg, #3E2723, #5D4037)',
                color: '#F5F5DC', border: 'none', borderRadius: 14,
                height: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.3s', boxShadow: '0 8px 24px rgba(62,39,35,0.25)',
              }}
              onMouseEnter={e => !added && (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <ShoppingCart size={18} />
              {added ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setWishlisted(w => !w)}
              style={{
                width: 50, height: 50, borderRadius: 14, border: '1.5px solid rgba(141,110,99,0.3)',
                background: wishlisted ? '#3E2723' : 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              <Heart size={20} fill={wishlisted ? '#F5F5DC' : 'none'} color={wishlisted ? '#F5F5DC' : '#8D6E63'} />
            </button>
          </div>

          {/* Trust Badges */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 32,
            background: '#FAFAF5', borderRadius: 16, padding: 20,
            border: '1px solid rgba(141,110,99,0.1)',
          }}>
            {[
              { icon: Truck, label: 'Free Shipping', sub: 'Orders over $75' },
              { icon: RotateCcw, label: 'Free Returns', sub: '30-day policy' },
              { icon: Shield, label: 'Secure Pay', sub: 'SSL encrypted' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, margin: '0 auto 8px',
                  background: 'linear-gradient(135deg, #EFEBE9, #D7CCC8)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={18} color="#5D4037" />
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#3E2723' }}>{label}</div>
                <div style={{ fontSize: 11, color: '#8D6E63', marginTop: 2 }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .pd-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
