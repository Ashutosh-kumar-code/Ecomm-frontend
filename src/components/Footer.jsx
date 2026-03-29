import { Coffee, Globe, Share2, Mail, Link2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#3E2723', color: '#BCAAA4', marginTop: 80 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, #8D6E63, #BCAAA4)',
                borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Coffee size={16} color="#3E2723" />
              </div>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#F5F5DC' }}>LuminaStore</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 220 }}>
              Premium curated essentials for your elevated lifestyle. Quality meets elegance.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {[Globe, Share2, Mail, Link2].map((Icon, i) => (
                <div key={i} style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: 'rgba(245,245,220,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,245,220,0.2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,245,220,0.08)'}
                >
                  <Icon size={15} color="#BCAAA4" />
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Shop',
              links: ['All Products', 'Electronics', 'Clothing', 'Home & Living', 'Accessories'],
            },
            {
              title: 'Support',
              links: ['Help Center', 'Returns', 'Shipping Info', 'Track Order', 'Contact Us'],
            },
            {
              title: 'Company',
              links: ['About Us', 'Careers', 'Press', 'Blog', 'Sustainability'],
            },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#F5F5DC', fontWeight: 700, fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" style={{
                      color: '#BCAAA4', textDecoration: 'none', fontSize: 13, transition: 'color 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.color = '#F5F5DC'}
                    onMouseLeave={e => e.target.style.color = '#BCAAA4'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          paddingTop: 28,
          borderTop: '1px solid rgba(245,245,220,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12, fontSize: 12,
        }}>
          <p>© 2026 LuminaStore. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="#" style={{ color: '#BCAAA4', textDecoration: 'none' }}>Privacy</a>
            <a href="#" style={{ color: '#BCAAA4', textDecoration: 'none' }}>Terms</a>
            <a href="#" style={{ color: '#BCAAA4', textDecoration: 'none' }}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
