import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, Search, Menu, X, Coffee, LogOut } from 'lucide-react';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalQuantity } = useSelector(state => state.cart);
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'Orders', to: '/orders' },
    { label: 'Profile', to: '/profile' },
  ];

  return (
    <nav style={{
      background: 'rgba(245,245,220,0.9)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(141,110,99,0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 36, height: 36, background: 'linear-gradient(135deg, #5D4037, #8D6E63)',
              borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Coffee size={20} color="#F5F5DC" />
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#3E2723', letterSpacing: '-0.5px' }}>
              Lumina<span style={{ color: '#8D6E63' }}>Store</span>
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <div style={{ display: 'none', flex: 1, maxWidth: 480, margin: '0 40px', position: 'relative' }} className="search-desktop">
            <input
              type="text"
              placeholder="Search products..."
              style={{
                width: '100%', padding: '10px 16px 10px 44px',
                background: 'white', border: '1.5px solid rgba(141,110,99,0.25)',
                borderRadius: 50, fontSize: 14, color: '#3E2723',
                outline: 'none', transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = '#5D4037'}
              onBlur={e => e.target.style.borderColor = 'rgba(141,110,99,0.25)'}
            />
            <Search size={17} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#8D6E63' }} />
          </div>

          {/* Desktop Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            {navLinks.map(link => (
              <Link key={link.label} to={link.to} style={{
                textDecoration: 'none', color: '#5D4037', fontWeight: 500, fontSize: 14,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#3E2723'}
              onMouseLeave={e => e.target.style.color = '#5D4037'}
              className="hidden md:block"
              >
                {link.label}
              </Link>
            ))}

            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12,
                background: totalQuantity > 0 ? 'linear-gradient(135deg, #5D4037, #8D6E63)' : 'white',
                border: '1.5px solid rgba(141,110,99,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s', cursor: 'pointer',
              }}>
                <ShoppingCart size={18} color={totalQuantity > 0 ? '#F5F5DC' : '#5D4037'} />
              </div>
              {totalQuantity > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -6,
                  background: '#3E2723', color: 'white',
                  fontSize: 10, fontWeight: 700,
                  width: 18, height: 18, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid #F5F5DC',
                }}>
                  {totalQuantity}
                </span>
              )}
            </Link>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {/* Profile Section */}
                <Link to="/profile" style={{
                  position: 'relative', textDecoration: 'none', display: 'flex', alignItems: 'center'
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#F5F5DC', fontSize: 14, fontWeight: 700,
                    border: '2px solid #F5F5DC', transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(62,39,35,0.15)'
                  }}>
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div style={{ marginLeft: 8 }}>
                    <span style={{
                      fontSize: 14, fontWeight: 600, color: '#3E2723',
                      transition: 'all 0.2s'
                    }}>
                      Profile
                    </span> 
                  </div>
                </Link>

                <button 
                  onClick={handleLogout}
                  style={{
                    background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                    color: '#F5F5DC', border: 'none', borderRadius: 10,
                    padding: '10px 20px', cursor: 'pointer',
                    fontWeight: 600, fontSize: 14,
                    boxShadow: '0 4px 16px rgba(62,39,35,0.15)',
                    // marginLeft: 12, 
                     display: 'flex', alignItems: 'center', gap: '8px' 
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#FFF3E0'; e.currentTarget.style.borderColor = '#5D4037'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(141,110,99,0.3)'; }}
                >
                  <LogOut size={14} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" style={{
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
                background: '#3E2723', color: '#F5F5DC',
                padding: '8px 18px', borderRadius: 50,
                fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#5D4037'}
              onMouseLeave={e => e.currentTarget.style.background = '#3E2723'}
              className="hidden sm:flex"
              >
                <User size={14} />
                Sign In
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
            >
              {mobileOpen ? <X size={24} color="#3E2723" /> : <Menu size={24} color="#3E2723" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{
            padding: '16px 0 20px',
            borderTop: '1px solid rgba(141,110,99,0.15)',
            display: 'flex', flexDirection: 'column', gap: 4,
          }}>
            {navLinks.map(link => (
              <Link key={link.label} to={link.to}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '10px 8px', textDecoration: 'none',
                  color: '#5D4037', fontWeight: 500,
                  borderRadius: 8, fontSize: 15,
                }}
              >
                {link.label}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <button 
                onClick={() => { handleLogout(); setMobileOpen(false); }}
                style={{ 
                  padding: '10px 8px', textDecoration: 'none', color: '#c62828', 
                  fontWeight: 600, background: 'none', border: 'none', 
                  textAlign: 'left', fontSize: 15, cursor: 'pointer',
                }}
              >
                <LogOut size={14} />
                Logout ({user?.name?.split(' ')[0]})
              </button>
            ) : (
              <Link to="/profile"
                onClick={() => setMobileOpen(false)}
                style={{ padding: '10px 8px', textDecoration: 'none', color: '#5D4037', fontWeight: 600 }}
              >
                My Profile
              </Link>
            )}
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .search-desktop { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
