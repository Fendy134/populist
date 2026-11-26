import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, Shield, Package, Save, LayoutDashboard, CheckCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const { user, profile, updateProfile, isAdmin, activateAdminAccess } = useAuth();
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
  });
  const [saving, setSaving] = useState(false);
  const [activatingAdmin, setActivatingAdmin] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
      });
    }
  }, [profile]);

  const handleActivateAdmin = async () => {
    setActivatingAdmin(true);
    try {
      await activateAdminAccess();
      toast.success('Hak akses Admin berhasil diaktifkan!');
    } catch (err) {
      toast.error('Gagal mengaktifkan role admin');
    } finally {
      setActivatingAdmin(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { error } = await updateProfile(formData);
      if (error) throw error;
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-page container">
      <div className="page-header">
        <h1>{isAdmin ? 'ADMIN & USER ACCOUNT' : 'CUSTOMER ACCOUNT'}</h1>
        <p className="profile-subtitle">Manage personal information and view your order history</p>
      </div>

      {/* QUICK ADMIN JUMP BANNER */}
      {isAdmin && (
        <div className="profile-admin-notice" style={{
          background: '#FFFFFF',
          color: '#111111',
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          borderRadius: '2px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle size={22} color="#A31A1A" />
            <div>
              <strong style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Akun Terverifikasi Sebagai Admin
              </strong>
              <div style={{ fontSize: '12px', color: '#555' }}>
                Anda memiliki akses penuh untuk menambah merchandise, upload foto dari file, kelola kategori, dan transaksi.
              </div>
            </div>
          </div>
          <Link
            to="/admin/products"
            className="btn btn-primary"
            style={{ padding: '8px 18px', fontSize: '13px', fontWeight: '700' }}
          >
            <LayoutDashboard size={16} /> BUKA ADMIN PANEL / UPLOAD MERCH
          </Link>
        </div>
      )}

      <div className="profile-grid">
        {/* SIDEBAR NAVIGATION */}
        <aside className="profile-sidebar">
          <div className="profile-user-card">
            <div className="profile-avatar">
              <User size={36} />
            </div>
            <h3>{profile?.full_name || 'Customer'}</h3>
            <span className="profile-email">{user?.email}</span>
            <span className="profile-role-badge">
              {isAdmin ? 'ADMINISTRATOR' : (profile?.role || 'customer')}
            </span>

            {!isAdmin && (
              <button
                type="button"
                onClick={handleActivateAdmin}
                disabled={activatingAdmin}
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '14px', width: '100%', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <Sparkles size={14} /> {activatingAdmin ? 'Mengaktifkan...' : 'Aktifkan Akses Admin'}
              </button>
            )}
          </div>

          <div className="profile-nav-links">
            <Link to="/profile" className="profile-nav-link active">
              <User size={18} /> My Profile
            </Link>
            <Link to="/orders" className="profile-nav-link">
              <Package size={18} /> Order History
            </Link>
            {isAdmin && (
              <Link to="/admin" className="profile-nav-link" style={{ color: '#FFFFFF', fontWeight: '700' }}>
                <LayoutDashboard size={18} /> Admin Dashboard
              </Link>
            )}
          </div>
        </aside>

        {/* EDIT PROFILE FORM */}
        <div className="profile-content-card">
          <h2>Edit Profile Information</h2>
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label className="form-label">Email Address (Read-only)</label>
              <div className="input-with-icon">
                <Mail size={16} />
                <input
                  type="email"
                  className="form-input"
                  value={user?.email || ''}
                  disabled
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <User size={16} />
                <input
                  type="text"
                  className="form-input"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  placeholder="Your full name"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Phone / WhatsApp Number</label>
              <div className="input-with-icon">
                <Phone size={16} />
                <input
                  type="tel"
                  className="form-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. 081234567890"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
              style={{ marginTop: '12px' }}
            >
              <Save size={16} /> {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
