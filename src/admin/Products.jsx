import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Star, UploadCloud, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../services/supabase';
import { productService } from '../services/productService';
import { getProductImages, uploadImageFile } from '../services/imageHelper';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [inputUrl, setInputUrl] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    band_id: '',
    category_id: '',
    price: '',
    description: '',
    images: [], // Multiple images array
    is_featured: false,
    is_active: true,
    variants: [
      { size: 'S', stock: 10, sku: '' },
      { size: 'M', stock: 15, sku: '' },
      { size: 'L', stock: 20, sku: '' },
      { size: 'XL', stock: 10, sku: '' },
    ]
  });

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [prodRes, catRes, bandRes] = await Promise.all([
        supabase
          .from('products')
          .select('*, bands(name), categories(name), product_variants(*)')
          .order('created_at', { ascending: false }),
        productService.getCategories(),
        productService.getBands()
      ]);
      setProducts(prodRes.data || []);
      setCategories(catRes.data || []);
      setBands(bandRes.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }

  const openCreateModal = () => {
    setEditingProduct(null);
    setInputUrl('');
    setFormData({
      name: '',
      slug: '',
      band_id: bands[0]?.id || '',
      category_id: categories[0]?.id || '',
      price: '',
      description: '',
      images: [],
      is_featured: false,
      is_active: true,
      variants: [
        { size: 'S', stock: 10, sku: '' },
        { size: 'M', stock: 15, sku: '' },
        { size: 'L', stock: 20, sku: '' },
        { size: 'XL', stock: 10, sku: '' },
      ]
    });
    setModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingProduct(p);
    setInputUrl('');
    const parsedImages = getProductImages(p);
    setFormData({
      name: p.name,
      slug: p.slug,
      band_id: p.band_id,
      category_id: p.category_id,
      price: p.price,
      description: p.description || '',
      images: parsedImages,
      is_featured: p.is_featured,
      is_active: p.is_active,
      variants: p.product_variants || []
    });
    setModalOpen(true);
  };

  // MULTIPLE IMAGE UPLOAD HANDLER
  const handleMultipleFilesUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploadingImages(true);
    const toastId = toast.loading(`Mengupload ${files.length} gambar...`);

    try {
      const uploadedUrls = [];
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;
        const url = await uploadImageFile(file);
        if (url) uploadedUrls.push(url);
      }

      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls]
      }));

      toast.success(`${uploadedUrls.length} gambar berhasil diupload!`, { id: toastId });
    } catch (err) {
      console.error(err);
      toast.error('Gagal mengupload gambar', { id: toastId });
    } finally {
      setUploadingImages(false);
      e.target.value = ''; // Reset input file
    }
  };

  // ADD IMAGE BY URL
  const handleAddImageUrl = (e) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, inputUrl.trim()]
    }));
    setInputUrl('');
    toast.success('URL gambar ditambahkan');
  };

  // REMOVE IMAGE
  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index)
    }));
  };

  // SET AS PRIMARY / COVER IMAGE (Move to index 0)
  const handleSetCover = (index) => {
    if (index === 0) return;
    setFormData(prev => {
      const updated = [...prev.images];
      const [target] = updated.splice(index, 1);
      updated.unshift(target);
      return { ...prev, images: updated };
    });
    toast.success('Ditetapkan sebagai gambar utama');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const slug = formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      // Store all images joined with ||| delimiter so it works with any database schema
      const imageUrlData = formData.images.length > 0 ? formData.images.join('|||') : '';

      const payload = {
        name: formData.name,
        slug,
        band_id: formData.band_id,
        category_id: formData.category_id,
        price: Number(formData.price),
        description: formData.description,
        image_url: imageUrlData,
        is_featured: formData.is_featured,
        is_active: formData.is_active,
        updated_at: new Date().toISOString()
      };

      let productId = editingProduct?.id;

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', editingProduct.id);
        if (error) throw error;
      } else {
        const { data: newProd, error } = await supabase
          .from('products')
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        productId = newProd.id;

        // Insert variants for new product
        if (formData.variants?.length > 0) {
          const varRows = formData.variants.map(v => ({
            product_id: productId,
            size: v.size,
            stock: Number(v.stock),
            sku: v.sku || `${slug}-${v.size}`.toUpperCase()
          }));
          await supabase.from('product_variants').insert(varRows);
        }
      }

      toast.success(editingProduct ? 'Produk diperbarui!' : 'Produk berhasil dibuat!');
      setModalOpen(false);
      loadAll();
    } catch (err) {
      toast.error(err.message || 'Error saving product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus produk merchandise ini?')) return;
    try {
      await supabase.from('product_variants').delete().eq('product_id', id);
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      toast.success('Produk dihapus');
      loadAll();
    } catch (err) {
      toast.error('Gagal menghapus produk');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1>PRODUCT MANAGEMENT</h1>
          <p>Kelola merchandise, upload multiple foto produk, dan atur stok varian</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Cover</th>
                <th>Name</th>
                <th>Band</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Photos</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const totalStock = p.product_variants?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;
                const images = getProductImages(p);
                return (
                  <tr key={p.id}>
                    <td>
                      <img
                        src={images[0] || 'https://placehold.co/50x50/FFFFFF/111?text=No+Img'}
                        alt={p.name}
                        style={{ width: '46px', height: '46px', objectFit: 'contain', background: '#fff', padding: '2px' }}
                      />
                    </td>
                    <td>
                      <strong>{p.name}</strong>
                      {p.is_featured && <span className="badge badge-approved" style={{ marginLeft: '6px' }}>Featured</span>}
                    </td>
                    <td>{p.bands?.name || 'N/A'}</td>
                    <td>{p.categories?.name || 'N/A'}</td>
                    <td>{formatPrice(p.price)}</td>
                    <td><strong>{totalStock}</strong> pcs</td>
                    <td>
                      <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
                        {images.length} {images.length > 1 ? 'photos' : 'photo'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${p.is_active ? 'badge-approved' : 'badge-rejected'}`}>
                        {p.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="action-btn-group">
                        <button className="action-icon-btn" onClick={() => openEditModal(p)} title="Edit">
                          <Edit size={16} />
                        </button>
                        <button className="action-icon-btn delete" onClick={() => handleDelete(p.id)} title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>{editingProduct ? 'Edit Product' : 'Add New Merchandise'}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent', color: '#fff' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Populist Underground Graphic Tee"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label">Band / Artist *</label>
                  <select
                    className="form-input"
                    value={formData.band_id}
                    onChange={(e) => setFormData({ ...formData, band_id: e.target.value })}
                    required
                  >
                    {bands.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group flex-1">
                  <label className="form-label">Category *</label>
                  <select
                    className="form-input"
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    required
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label">Price (IDR) *</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="149000"
                    required
                  />
                </div>
              </div>

              {/* MULTIPLE IMAGE UPLOAD SECTION */}
              <div className="form-group" style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.15)' }}>
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}>
                  <ImageIcon size={16} /> Foto Produk (Bisa Upload Langsung & Lebih Dari 1)
                </label>

                {/* DROPZONE / BROWSE BUTTON */}
                <div className="multi-upload-dropzone">
                  <input
                    type="file"
                    id="product-images-input"
                    multiple
                    accept="image/*"
                    onChange={handleMultipleFilesUpload}
                    disabled={uploadingImages}
                  />
                  <label htmlFor="product-images-input" className="multi-upload-label">
                    <UploadCloud size={24} />
                    <span>
                      {uploadingImages ? 'Sedang mengupload...' : 'Klik untuk Pilih Foto dari Perangkat (Bisa pilih sekaligus banyak)'}
                    </span>
                    <small>Format: JPG, PNG, WebP (Otomatis dioptimasi)</small>
                  </label>
                </div>

                {/* OR ADD VIA URL */}
                <div className="url-input-row" style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <input
                    type="url"
                    className="form-input"
                    placeholder="Atau tambahkan URL gambar online..."
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    style={{ padding: '8px 12px', fontSize: '13px' }}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleAddImageUrl}
                  >
                    + Add URL
                  </button>
                </div>

                {/* PREVIEW GALLERY */}
                {formData.images.length > 0 && (
                  <div className="uploaded-gallery-preview" style={{ marginTop: '16px' }}>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Daftar Foto ({formData.images.length}): Foto pertama adalah foto sampul utama
                    </div>
                    <div className="preview-thumbs-grid">
                      {formData.images.map((imgUrl, idx) => (
                        <div key={idx} className={`thumb-preview-item ${idx === 0 ? 'is-cover' : ''}`}>
                          <img src={imgUrl} alt={`Preview ${idx + 1}`} />
                          {idx === 0 && (
                            <span className="cover-badge">
                              <Star size={10} fill="#fff" /> Cover
                            </span>
                          )}
                          <div className="thumb-item-actions">
                            {idx !== 0 && (
                              <button
                                type="button"
                                className="thumb-action-btn set-cover-btn"
                                onClick={() => handleSetCover(idx)}
                                title="Jadikan Sampul Utama"
                              >
                                <Star size={12} />
                              </button>
                            )}
                            <button
                              type="button"
                              className="thumb-action-btn delete-thumb-btn"
                              onClick={() => handleRemoveImage(idx)}
                              title="Hapus foto ini"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Official merchandise description..."
                />
              </div>

              <div style={{ display: 'flex', gap: '24px', margin: '16px 0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  />
                  <span>Featured Product</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  />
                  <span>Active & Visible</span>
                </label>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '16px' }}
                disabled={uploadingImages}
              >
                {uploadingImages ? 'Menunggu Upload...' : 'Save Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
