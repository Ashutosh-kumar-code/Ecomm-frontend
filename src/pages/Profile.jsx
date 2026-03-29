import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProfile, updateProfile } from '../services/profileService';
import { User, Mail, Phone, MapPin, Calendar, Edit2, Save, ArrowLeft, Shield, Package, Settings, Camera, Award, Clock, CheckCircle } from 'lucide-react';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      setProfile(response.user);
      setFormData(response.user);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      setProfile(null);
      setFormData({});
      setLoading(false);
    }
  };

  const handleEditToggle = () => {
    setEditing(!editing);
    setMessage('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await updateProfile(formData);
      setProfile(response.user);
      setEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Failed to update profile:', error);
      setMessage('Failed to update profile. Please try again.');
    }
  };

  if (loading) {
    return (
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 18, color: '#8D6E63' }}>Loading profile...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 18, color: '#8D6E63' }}>Failed to load profile</div>
        <Link to="/login" style={{ color: '#3E2723', textDecoration: 'none' }}>
          Please login again
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'white', border: '1px solid rgba(141,110,99,0.2)',
            borderRadius: 10, padding: '8px 12px', cursor: 'pointer',
            display: 'flex', alignItems: 'center',
          }}>
            <ArrowLeft size={18} color="#5D4037" />
          </button>
        </Link>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#3E2723' }}>
          My Profile
        </h1>
        {!editing && (
          <button
            onClick={handleEditToggle}
            style={{
              background: 'linear-gradient(135deg, #3E2723, #5D4037)',
              color: '#F5F5DC', border: 'none', borderRadius: 10,
              padding: '10px 20px', cursor: 'pointer',
              fontWeight: 600, fontSize: 14,
              boxShadow: '0 4px 16px rgba(62,39,35,0.15)',
            }}
          >
            <Edit2 size={16} style={{ marginRight: 8 }} />
            Edit Profile
          </button>
        )}
      </div>

      {/* Success/Error Message */}
      {message && (
        <div style={{
          background: message.includes('successfully') ? '#4CAF50' : '#f44336',
          color: 'white', padding: '12px 16px', borderRadius: 8,
          marginBottom: 24, textAlign: 'center', fontWeight: 500
        }}>
          {message}
        </div>
      )}

      {/* Profile Form */}
      <div style={{
        background: 'white', borderRadius: 24, padding: 32,
        border: '1px solid rgba(141,110,99,0.12)',
        boxShadow: '0 8px 32px rgba(62,39,35,0.08)',
      }}>
        {editing ? (
          <form onSubmit={handleSave}>
            {/* Name Field */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name || ''}
                onChange={handleInputChange}
                style={{
                  width: '100%', padding: '12px 16px',
                  border: '1px solid rgba(141,110,99,0.2)', borderRadius: 10,
                  fontSize: 16, outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                placeholder="Enter your full name"
              />
            </div>

            {/* Email Field */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleInputChange}
                disabled
                style={{
                  width: '100%', padding: '12px 16px',
                  border: '1px solid rgba(141,110,99,0.2)', borderRadius: 10,
                  fontSize: 16, outline: 'none', backgroundColor: '#f5f5f5',
                  cursor: 'not-allowed'
                }}
                placeholder="your@email.com"
              />
            </div>

            {/* Role Field */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontWeight: 600, color: '#3E2723', marginBottom: 8 }}>
                Account Type
              </label>
              <select
                name="role"
                value={formData.role || 'user'}
                onChange={handleInputChange}
                style={{
                  width: '100%', padding: '12px 16px',
                  border: '1px solid rgba(141,110,99,0.2)', borderRadius: 10,
                  fontSize: 16, outline: 'none', backgroundColor: '#f5f5f5'
                }}
              >
                <option value="user">Customer</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            {/* Form Actions */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                  color: '#F5F5DC', border: 'none', borderRadius: 10,
                  padding: '12px 24px', cursor: 'pointer',
                  fontWeight: 600, fontSize: 14,
                  boxShadow: '0 4px 16px rgba(62,39,35,0.15)',
                }}
              >
                <Save size={16} style={{ marginRight: 8 }} />
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleEditToggle}
                style={{
                  background: 'transparent', color: '#8D6E63',
                  border: '1px solid rgba(141,110,99,0.3)', borderRadius: 10,
                  padding: '12px 24px', cursor: 'pointer',
                  fontWeight: 500, fontSize: 14
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          /* Profile Display */
          <div>
            {/* Profile Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
              <div style={{
                width: 100, height: 100, borderRadius: '50%',
                background: 'linear-gradient(135deg, #3E2723, #5D4037)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#F5F5DC', fontSize: 32, fontWeight: 700
              }}>
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 700, color: '#3E2723', marginBottom: 4 }}>
                  {profile.name || 'User Name'}
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#8D6E63' }}>
                  <Shield size={16} />
                  <span style={{ fontSize: 14, fontWeight: 500 }}>
                    {profile.role === 'admin' ? 'Administrator' : 'Customer'}
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: '#3E2723', marginBottom: 16 }}>
                  Contact Information
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Mail size={18} color="#8D6E63" />
                    <span style={{ fontSize: 14, color: '#5D4037' }}>
                      {profile.email || 'No email provided'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Phone size={18} color="#8D6E63" />
                    <span style={{ fontSize: 14, color: '#5D4037' }}>
                      No phone number
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <MapPin size={18} color="#8D6E63" />
                    <span style={{ fontSize: 14, color: '#5D4037' }}>
                      No address provided
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: '#3E2723', marginBottom: 16 }}>
                  Account Information
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Calendar size={18} color="#8D6E63" />
                    <span style={{ fontSize: 14, color: '#5D4037' }}>
                      Member since {new Date(profile.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Package size={18} color="#8D6E63" />
                    <span style={{ fontSize: 14, color: '#5D4037' }}>
                      {profile.role === 'admin' ? 'Full Access' : 'Standard Access'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {!editing && (
        <div style={{ marginTop: 32, textAlign: 'center' }}>
          <Link to="/cart" style={{
            display: 'inline-block', background: 'linear-gradient(135deg, #3E2723, #5D4037)',
            color: '#F5F5DC', padding: '12px 24px', borderRadius: 10,
            textDecoration: 'none', fontWeight: 600, fontSize: 14,
            boxShadow: '0 4px 16px rgba(62,39,35,0.15)',
            marginRight: 12
          }}>
            View Cart
          </Link>
          <Link to="/orders" style={{
            display: 'inline-block', background: 'white',
            color: '#3E2723', padding: '12px 24px', borderRadius: 10,
            textDecoration: 'none', fontWeight: 600, fontSize: 14,
            border: '1px solid rgba(141,110,99,0.3)'
          }}>
            View Orders
          </Link>
        </div>
      )}
    </div>
  );
}
