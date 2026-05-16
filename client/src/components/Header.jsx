import React, { useState, useEffect } from 'react';
import { Plus, Search, ShoppingBag, Menu } from 'lucide-react';

export default function Header({ onAddProduct, onToggleSidebar }) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header style={{
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      padding: isMobile ? '12px 16px' : '16px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Left side Context Breadcrumb Verbatim from Figma Blueprint */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {isMobile && (
          <button
            onClick={onToggleSidebar}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-main)',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#F8F9FA'
            }}
            title="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Literal extracted Shopping Bag icon accompanying Products header */}
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ShoppingBag size={18} strokeWidth={2.5} />
          </div>
          <h2 style={{ fontSize: isMobile ? '1.2rem' : '1.35rem', color: 'var(--text-main)', margin: 0, fontWeight: 700 }}>
            Products
          </h2>
        </div>
      </div>

      {/* Right side Services Search & Actions Verbatim */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '10px' : '20px', flex: isMobile ? 1 : 'none', justifyContent: 'flex-end' }}>
        {/* Literal extracted placeholder string: "Search Services, Products" */}
        <div style={{ position: 'relative', display: isMobile ? 'none' : 'flex', alignItems: 'center', width: '280px' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search Services, Products"
            style={{
              width: '100%',
              padding: '10px 12px 10px 36px',
              backgroundColor: '#F8F9FA',
              border: '1px solid var(--border-input)',
              borderRadius: '6px',
              fontSize: '0.9rem',
              color: 'var(--text-main)',
              outline: 'none',
              transition: 'border-color var(--transition-fast)'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--primary-brand)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border-input)'}
          />
        </div>

        {/* Action Button */}
        <button className="btn btn-primary" onClick={onAddProduct} style={{ padding: isMobile ? '10px 14px' : '12px 24px', borderRadius: '6px' }}>
          <Plus size={18} strokeWidth={2.5} />
          <span style={{ fontSize: '0.95rem' }}>Add Product</span>
        </button>
      </div>
    </header>
  );
}
