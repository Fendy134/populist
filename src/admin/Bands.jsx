import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { supabase } from '../services/supabase';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminBands() {
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBand, setEditingBand] = useState(null);
  const [formData, setFormData] = useState({ name: '', slug: '', description: '', image_url: '' });

  useEffect(() => {
    loadBands();
  }, []);

  async function loadBands() {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('bands').select('*').order('name');
      if (error) throw error;
      setBands(data || []);
    } catch (err) {
      toast.error('Failed to load bands');
    } finally {
      setLoading(false);
    }
  }

  const openCreate = () => {
    setEditingBand(null);
    setFormData({ name: '', slug: '', description: '', image_url: '' });
    setModalOpen(true);
  };

  const openEdit = (b) => {
    setEditingBand(b);
    setFormData({ name: b.name, slug: b.slug, description: b.description || '', image_url: b.image_url || '' });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const slug = formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const payload = {
        name: formData.name,
        slug,
        description: formData.description,
        image_url: formData.image_url
      };

      if (editingBand) {
        const { error } = await supabase.from('bands').update(payload).eq('id', editingBand.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('bands').insert(payload);
        if (error) throw error;
      }

      toast.success(editingBand ? 'Band updated' : 'Band registered');
      setModalOpen(false);
      loadBands();
    } catch (err) {
      toast.error(err.message || 'Error saving band');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this band profile?')) return;
    try {
      const { error } = await supabase.from('bands').delete().eq('id', id);
      if (error) throw error;
      toast.success('Band deleted');
      loadBands();
    } catch (err) {
      toast.error('Failed to delete band');
    }
  };

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1>BAND & ARTIST ROSTER</h1>
          <p>Manage the Indonesian independent bands represented on POPULIST MERCH</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} /> Register Band
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Band Name</th>
                <th>Slug</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bands.map((b) => (
                <tr key={b.id}>
                  <td>
                    <img
                      src={b.image_url || 'https://placehold.co/50x50/1C1C1C/777?text=Band'}
                      alt={b.name}
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }}
                    />
                  </td>
                  <td><strong>{b.name}</strong></td>
                  <td><code>{b.slug}</code></td>
                  <td>{b.description ? b.description.slice(0, 70) + '...' : '-'}</td>
                  <td>
                    <div className="action-btn-group">
                      <button className="action-icon-btn" onClick={() => openEdit(b)}>
                        <Edit size={16} />
                      </button>
                      <button className="action-icon-btn delete" onClick={() => handleDelete(b.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>{editingBand ? 'Edit Band' : 'Register New Band'}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent', color: '#fff' }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Band / Artist Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Hindia"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  className="form-input"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div className="form-group">
                <label className="form-label">Biography / Description</label>
                <textarea
                  className="form-input"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Short band description and genre profile..."
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Save Band
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
