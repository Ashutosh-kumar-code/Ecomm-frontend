import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Grid, ShoppingCart, Star } from 'lucide-react';
import { addToCart } from '../services/cartService';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addingToCart, setAddingToCart] = useState({});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/v1/products');
      const data = await response.json();
      console.log('API Response:', data);
      
      // Handle the correct response format
      let products = [];
      if (data.success && data.products) {
        products = data.products;
      } else if (data.products) {
        products = data.products;
      } else if (Array.isArray(data)) {
        products = data;
      }
      
      console.log('Products fetched:', products);
      setProducts(products);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId, productName) => {
    try {
      setAddingToCart(prev => ({ ...prev, [productId]: true }));
      await addToCart(productId, 1);
      alert(`${productName} added to cart successfully!`);
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add item to cart');
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = searchTerm.trim() === '' || (product.name && product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || (product.category && product.category === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  console.log("filteredProducts=",products)

  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#3E2723' }}>
          All Products
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Search Bar */}
          <div style={{ position: 'relative', flex: 1, maxWidth: 480 }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%', padding: '12px 16px 12px 44px',
                background: 'white', border: '1.5px solid rgba(141,110,99,0.25)',
                borderRadius: 50, fontSize: 14, color: '#3E2723',
                outline: 'none', transition: 'border-color 0.2s'
              }}
            />
            <Search size={17} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#8D6E63' }} />
          </div>

          {/* Category Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Filter size={20} color="#8D6E63" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: '8px 16px', border: '1.5px solid rgba(141,110,99,0.25)',
                borderRadius: 10, fontSize: 14, color: '#3E2723',
                background: 'white', cursor: 'pointer'
              }}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <div key={index} style={{
              background: 'white', borderRadius: 20, padding: 20,
              border: '1px solid rgba(141,110,99,0.1)',
              boxShadow: '0 4px 16px rgba(62,39,35,0.08)',
              height: 300
            }}>
              <div style={{ background: '#E0E0E', borderRadius: 12, height: 20, width: '60%', marginBottom: 16 }} />
              <div style={{ background: '#E0E0E', borderRadius: 8, height: 12, width: '40%', marginBottom: 12 }} />
            </div>
          ))
        ) : filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 24px' }}>
            <div style={{ fontSize: 18, color: '#8D6E63', marginBottom: 16 }}>No products found</div>
            <div style={{ fontSize: 14, color: '#A1887F' }}>Try adjusting your search or filter criteria</div>
          </div>
        ) : (
          filteredProducts.map(product => (
            <div key={product._id} style={{
              background: 'white',
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(62,39,35,0.08)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              border: '1px solid rgba(141,110,99,0.08)',
              position: 'relative'
            }}>
              {/* Product Image Container */}
              <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: 280,
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #FAFAFA, #F5F5F5)'
                }}>
                  <img 
                    src={product.images?.[0] || 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800'} 
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                  />
                  
                  {/* Overlay on Hover */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 0%, rgba(62,39,35,0.7) 100%)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 20
                  }}>
                    <div style={{
                      color: 'white',
                      fontSize: 14,
                      fontWeight: 600,
                      transform: 'translateY(20px)',
                      transition: 'transform 0.3s ease'
                    }}>
                      Quick View
                    </div>
                  </div>
                </div>
              </Link>

              {/* Product Content */}
              <div style={{ padding: 24 }}>
                {/* Category Badge */}
                <div style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                  color: '#F5F5DC',
                  padding: '6px 12px',
                  borderRadius: 20,
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 12
                }}>
                  {product.category || 'General'}
                </div>

                {/* Product Title */}
                <h3 style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#3E2723',
                  marginBottom: 8,
                  lineHeight: 1.3,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {product.name}
                </h3>

                {/* Rating and Price Row */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          size={14} 
                          color={i < Math.floor(product.ratings || 0) ? '#FFD700' : '#E0E0E0'}
                          fill={i < Math.floor(product.ratings || 0) ? '#FFD700' : 'none'}
                        />
                      ))}
                      <span style={{ 
                        fontSize: 13, 
                        color: '#8D6E63', 
                        marginLeft: 6,
                        fontWeight: 500
                      }}>
                        {product.ratings || 0}
                      </span>
                    </div>
                    <span style={{ 
                      fontSize: 12, 
                      color: '#A1887F',
                      marginLeft: 8
                    }}>
                      ({product.reviews || 0} reviews)
                    </span>
                  </div>
                </div>

                {/* Price Section */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 16
                }}>
                  <span style={{ 
                    fontSize: 24, 
                    fontWeight: 800, 
                    color: '#3E2723',
                    lineHeight: 1
                  }}>
                    ₹{product.discount ? 
                      (product.price * (1 - product.discount / 100)).toFixed(2) : 
                      product.price
                    }
                  </span>
                  {product.discount > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ 
                        fontSize: 16, 
                        color: '#8D6E63', 
                        textDecoration: 'line-through',
                        fontWeight: 400
                      }}>
                        ₹{product.price}
                      </span>
                      <span style={{
                        background: '#4CAF50',
                        color: 'white',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 12,
                        marginTop: 4
                      }}>
                        {product.discount}% OFF
                      </span>
                    </div>
                  )}
                </div>

                {/* Brand and Stock Info */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 20,
                  fontSize: 14,
                  color: '#5D4037'
                }}>
                  <span style={{ fontWeight: 600 }}>
                    {product.brand || 'Premium Brand'}
                  </span>
                  <span style={{
                    fontSize: 13,
                    fontWeight: 500,
                    padding: '4px 8px',
                    borderRadius: 8,
                    background: product.stock > 5 ? '#E8F5E8' : '#FFF3E0',
                    color: product.stock > 5 ? '#2E7D32' : '#F57C00'
                  }}>
                    {product.stock > 5 ? `In Stock (${product.stock})` : `Only ${product.stock} left!`}
                  </span>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(product._id, product.name);
                    }}
                    disabled={addingToCart[product._id]}
                    style={{
                      flex: 1,
                      background: addingToCart[product._id] ? '#9E9E9E' : 'linear-gradient(135deg, #3E2723, #5D4037)',
                      color: '#F5F5DC',
                      border: 'none',
                      borderRadius: 12,
                      padding: '14px 20px',
                      cursor: addingToCart[product._id] ? 'not-allowed' : 'pointer',
                      fontSize: 14,
                      fontWeight: 600,
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8
                    }}
                  >
                    {addingToCart[product._id] ? (
                      <>
                        <div style={{
                          width: 16,
                          height: 16,
                          border: '2px solid #F5F5DC',
                          borderTop: '2px solid transparent',
                          borderRadius: '50%',
                          animation: 'spin 1s linear infinite'
                        }}></div>
                        Adding...
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={16} />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hover Effects */}
              <style>{`
                div:hover img {
                  transform: scale(1.05);
                }
                div:hover .overlay {
                  opacity: 1;
                }
                div:hover .overlay-text {
                  transform: translateY(0);
                }
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
