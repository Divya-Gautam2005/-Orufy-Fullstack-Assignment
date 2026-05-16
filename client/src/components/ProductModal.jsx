import React, { useState, useEffect } from 'react';
import { X, Upload, AlertCircle } from 'lucide-react';

export default function ProductModal({ isOpen, onClose, onSave, initialData }) {
  const isEdit = !!initialData;

  const [formData, setFormData] = useState({
    name: '',
    type: 'Foods',
    stock: '',
    mrp: '',
    sellingPrice: '',
    brand: '',
    images: [],
    exchangeEligibility: 'Yes'
  });

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name || '',
          type: initialData.type || 'Foods',
          stock: initialData.stock ?? '',
          mrp: initialData.mrp ?? '',
          sellingPrice: initialData.sellingPrice ?? '',
          brand: initialData.brand || '',
          images: initialData.images || [],
          exchangeEligibility: initialData.exchangeEligibility ? 'Yes' : 'No'
        });
      } else {
        setFormData({
          name: '',
          type: 'Foods',
          stock: '',
          mrp: '',
          sellingPrice: '',
          brand: '',
          images: [],
          exchangeEligibility: 'Yes'
        });
      }
      setError('');
      setImageUrlInput('');
      setIsSubmitting(false);
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, imageUrlInput.trim()]
    }));
    setImageUrlInput('');
  };

  const handleFileUpload = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = null;
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) return setError('Product Name is required.');
    if (!formData.brand.trim()) return setError('Brand Name is required.');
    if (formData.stock === '' || Number(formData.stock) < 0) return setError('Please provide a valid Stock Quantity.');
    if (formData.mrp === '' || Number(formData.mrp) < 0) return setError('Please provide a valid MRP.');
    if (formData.sellingPrice === '' || Number(formData.sellingPrice) < 0) return setError('Please provide a valid Selling Price.');

    setIsSubmitting(true);
    try {
      await onSave({
        ...formData,
        stock: Number(formData.stock),
        mrp: Number(formData.mrp),
        sellingPrice: Number(formData.sellingPrice),
        exchangeEligibility: formData.exchangeEligibility === 'Yes',
        status: 'Published' // default visibility
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Error saving product details.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Titled Verbatim: "Add Product" */}
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Product' : 'Add Product'}</h2>
          <button className="modal-close-btn" onClick={onClose} type="button">
            <X size={20} />
          </button>
        </div>

        {/* Verbatim Figma sequence mapping inside Form Body */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', maxHeight: 'calc(90vh - 75px)' }}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {error && (
              <div style={{
                padding: '12px 16px',
                backgroundColor: 'var(--danger-bg)',
                color: 'var(--danger-text)',
                borderRadius: '6px',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 500
              }}>
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            {/* 1. Product Name */}
            <div>
              <label className="form-label">Product Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="CakeZone Walnut Brownie"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* 2. Product Type */}
            <div>
              <label className="form-label">Product Type</label>
              <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
                <option value="Foods">Foods</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothes">Clothes</option>
                <option value="Beauty Products">Beauty Products</option>
                <option value="Others">Others</option>
              </select>
            </div>

            {/* 3. Quantity Stock */}
            <div>
              <label className="form-label">Quantity Stock</label>
              <input
                type="number"
                name="stock"
                className="form-input"
                placeholder="Total numbers of Stock available"
                min="0"
                value={formData.stock}
                onChange={handleChange}
                required
              />
            </div>

            {/* 4. MRP */}
            <div>
              <label className="form-label">MRP</label>
              <input
                type="number"
                name="mrp"
                className="form-input"
                placeholder="Total numbers of Stock available"
                min="0"
                step="0.01"
                value={formData.mrp}
                onChange={handleChange}
                required
              />
            </div>

            {/* 5. Selling Price */}
            <div>
              <label className="form-label">Selling Price</label>
              <input
                type="number"
                name="sellingPrice"
                className="form-input"
                placeholder="Total numbers of Stock available"
                min="0"
                step="0.01"
                value={formData.sellingPrice}
                onChange={handleChange}
                required
              />
            </div>

            {/* 6. Brand Name */}
            <div>
              <label className="form-label">Brand Name</label>
              <input
                type="text"
                name="brand"
                className="form-input"
                placeholder="Total numbers of Stock available"
                value={formData.brand}
                onChange={handleChange}
                required
              />
            </div>

            {/* 7. Upload Product Images */}
            <div>
              <label className="form-label">Upload Product Images</label>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <input
                  type="url"
                  placeholder="Paste external Image link..."
                  className="form-input"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAddImageUrl}
                  style={{ padding: '0 16px' }}
                >
                  Add Link
                </button>
              </div>

              {/* Literal Dropzone layout: Dashed boundary area containing text "Enter Description" and a bold "Browse" button */}
              <div style={{
                border: '2px dashed var(--border-input)',
                borderRadius: '6px',
                padding: '24px',
                textAlign: 'center',
                backgroundColor: '#F8F9FA',
                position: 'relative',
                cursor: 'pointer'
              }}>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0,
                    cursor: 'pointer',
                    width: '100%',
                    height: '100%'
                  }}
                />
                
                <Upload size={24} style={{ color: 'var(--text-muted)', margin: '0 auto 12px auto' }} />
                
                {/* Literal Text string */}
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 500, marginBottom: '12px' }}>
                  Enter Description
                </p>

                {/* Literal bold Browse trigger button */}
                <span style={{
                  display: 'inline-block',
                  padding: '6px 16px',
                  backgroundColor: 'white',
                  border: '1px solid var(--border-input)',
                  borderRadius: '4px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  Browse
                </span>
              </div>

              {/* Render loaded image blocks */}
              {formData.images.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                  {formData.images.map((imgUrl, idx) => (
                    <div key={idx} style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #ddd' }}>
                      <img src={imgUrl} alt="uploaded" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        style={{ position: 'absolute', top: 2, right: 2, background: 'rgba(0,0,0,0.6)', color: 'white', border: 'none', borderRadius: '50%', width: 16, height: 16, fontSize: 10, cursor: 'pointer' }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 8. Exchange or return eligibility */}
            <div>
              <label className="form-label">Exchange or return eligibility</label>
              <select
                name="exchangeEligibility"
                className="form-select"
                value={formData.exchangeEligibility}
                onChange={handleChange}
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>

          {/* Action Footer featuring solid Purple "Create" button */}
          <div className="modal-footer">
            <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ padding: '12px 32px', borderRadius: '6px' }}>
              {isSubmitting ? 'Saving...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
