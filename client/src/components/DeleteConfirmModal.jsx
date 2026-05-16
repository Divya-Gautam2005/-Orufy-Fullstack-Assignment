import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, productName }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
        {/* Simple elegant Close Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px 12px 0 12px' }}>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Center Content */}
        <div style={{ padding: '0 32px 24px 32px', textAlign: 'center' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: 'var(--danger-bg)',
            color: 'var(--danger-text)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.15)'
          }}>
            <AlertTriangle size={28} strokeWidth={2.5} />
          </div>

          <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '8px' }}>
            Delete Product?
          </h3>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Are you sure you want to delete <strong style={{ color: 'var(--text-main)' }}>{productName || 'this product'}</strong>? This action cannot be undone and will remove it permanently from inventory.
          </p>
        </div>

        {/* Action Controls */}
        <div style={{
          padding: '16px 24px',
          backgroundColor: 'var(--bg-primary)',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          gap: '12px',
          justifyContent: 'center'
        }}>
          <button className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} style={{ flex: 1 }}>
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}
