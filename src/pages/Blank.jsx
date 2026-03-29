import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function Blank() {
  return (
    <div style={{
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: '#F5F5DC',
      padding: '32px 24px'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        marginBottom: 32
      }}>
        <h1 style={{
          fontSize: 28, 
          fontWeight: 800, 
          color: '#3E2723',
          margin: 0
        }}>
          Blank Page
        </h1>
        <Link to="/" style={{
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 20px',
          borderRadius: 12,
          background: 'linear-gradient(135deg, #3E2723, #5D4037)',
          color: '#F5F5DC',
          fontWeight: 600,
          fontSize: 14,
          transition: 'all 0.2s'
        }}>
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 24px'
      }}>
        <div style={{
          textAlign: 'center',
          maxWidth: 600
        }}>
          <div style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3E2723, #5D4037)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 32,
            boxShadow: '0 8px 32px rgba(62,39,35,0.15)'
          }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                fontSize: 48,
                fontWeight: 800,
                color: '#3E2723'
              }}>
                ?
              </div>
            </div>
          </div>

          <h2 style={{
            fontSize: 24,
            fontWeight: 700,
            color: '#3E2723',
            marginBottom: 16
          }}>
            This is a Blank Page
          </h2>

          <p style={{
            fontSize: 18,
            color: '#5D4037',
            lineHeight: 1.6,
            marginBottom: 32
          }}>
            This page is intentionally left blank. It can be used for:
          </p>

          <ul style={{
            fontSize: 16,
            color: '#5D4037',
            lineHeight: 1.6,
            listStyle: 'none',
            padding: 0
          }}>
            <li style={{ marginBottom: 12 }}>
              <strong style={{ color: '#3E2723' }}>Custom Components:</strong>
              <br />
              Use this as a starting point for new components
            </li>
            <li style={{ marginBottom: 12 }}>
              <strong style={{ color: '#3E2723' }}>Testing:</strong>
              <br />
              Perfect for testing layouts and styles
            </li>
            <li style={{ marginBottom: 12 }}>
              <strong style={{ color: '#3E2723' }}>Future Pages:</strong>
              <br />
              Can be expanded for additional features
            </li>
          </ul>

          <div style={{
            marginTop: 32,
            padding: 24,
            background: 'white',
            borderRadius: 16,
            border: '1px solid rgba(141,110,99,0.1)',
            boxShadow: '0 2px 8px rgba(62,39,35,0.05)'
          }}>
            <h3 style={{
              fontSize: 16,
              fontWeight: 600,
              color: '#3E2723',
              marginBottom: 12
            }}>
              Quick Navigation
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link to="/" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 16px',
                borderRadius: 8,
                textDecoration: 'none',
                background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                color: '#F5F5DC',
                fontWeight: 500,
                fontSize: 14,
                transition: 'all 0.2s'
              }}>
                <Home size={16} />
                Home
              </Link>
              <Link to="/products" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 16px',
                borderRadius: 8,
                textDecoration: 'none',
                background: 'white',
                color: '#3E2723',
                fontWeight: 500,
                fontSize: 14,
                border: '1px solid rgba(141,110,99,0.2)',
                transition: 'all 0.2s'
              }}>
                <ShoppingCart size={16} />
                Products
              </Link>
              <Link to="/profile" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 16px',
                borderRadius: 8,
                textDecoration: 'none',
                background: 'white',
                color: '#3E2723',
                fontWeight: 500,
                fontSize: 14,
                border: '1px solid rgba(141,110,99,0.2)',
                transition: 'all 0.2s'
              }}>
                <User size={16} />
                Profile
              </Link>
              <Link to="/cart" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 16px',
                borderRadius: 8,
                textDecoration: 'none',
                background: 'white',
                color: '#3E2723',
                fontWeight: 500,
                fontSize: 14,
                border: '1px solid rgba(141,110,99,0.2)',
                transition: 'all 0.2s'
              }}>
                <ShoppingCart size={16} />
                Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
