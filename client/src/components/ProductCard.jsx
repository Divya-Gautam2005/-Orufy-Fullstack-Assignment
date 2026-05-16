import React from 'react';
import { Trash2, Edit } from 'lucide-react';

export default function ProductCard({ product, onEdit, onDelete, onTogglePublish }) {
  // Safe default image if missing
  const displayImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : (product.image || 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format&fit=crop&q=80');
    
  const imageCount = product.images ? product.images.length : (product.image ? 1 : 0);

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #E2E8F0',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
    }}>
      {/* Image Container with Dots */}
      <div style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: '100%',
          height: '200px',
          borderRadius: '12px',
          overflow: 'hidden',
          backgroundColor: '#F8F9FA',
          marginBottom: '12px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <img
            src={displayImage}
            alt={product.name}
            style={{ width: 'auto', height: '100%', objectFit: 'contain' }}
          />
        </div>
        
        {/* Pagination Dots */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#FF3B30' }}></div>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#E2E8F0' }}></div>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#E2E8F0' }}></div>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#E2E8F0' }}></div>
        </div>
      </div>

      {/* Details List */}
      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1E1E2D', marginBottom: '16px', lineHeight: 1.3 }}>
        {product.name}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>Product type -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>{product.type || product.category || 'Food'}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>Quantity Stock -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>{product.stock ?? 200}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>MRP -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>₹ {product.mrp ?? 2000}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>Selling Price -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>₹ {product.sellingPrice ?? product.price ?? 2000}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>Brand Name -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>{product.brand || 'CakeZone'}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>Total Number of images -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>{Math.max(1, imageCount)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #F1F5F9', paddingBottom: '4px' }}>
          <span style={{ color: '#94A3B8' }}>Exchange Eligibility -</span>
          <span style={{ fontWeight: 600, color: '#1E1E2D' }}>{product.exchangeEligibility ? 'YES' : 'NO'}</span>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
        {product.status === 'Published' ? (
          <button
            onClick={() => onTogglePublish(product._id)}
            style={{
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              backgroundColor: '#00D000', color: 'white', fontWeight: 600, fontSize: '0.9rem'
            }}
          >
            Unpublish
          </button>
        ) : (
          <button
            onClick={() => onTogglePublish(product._id)}
            style={{
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              backgroundColor: '#5A189A', color: 'white', fontWeight: 600, fontSize: '0.9rem'
            }}
          >
            Publish
          </button>
        )}

        <button
          onClick={() => onEdit(product)}
          style={{
            flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0', cursor: 'pointer',
            backgroundColor: 'white', color: '#1E1E2D', fontWeight: 600, fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
          }}
        >
          Edit <Edit size={14} color="#64748B" />
        </button>

        <button
          onClick={() => onDelete(product)}
          style={{
            width: '40px', padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0', cursor: 'pointer',
            backgroundColor: 'white', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
