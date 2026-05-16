import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Search, Link as LinkIcon, LogOut, X } from 'lucide-react';

export default function Sidebar({ searchTerm, setSearchTerm, onLogout, isOpen, onClose }) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Semi-transparent backdrop overlay on mobile viewports */}
      {isMobile && isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(2px)',
            zIndex: 90,
            animation: 'fadeIn var(--transition-fast)'
          }}
        />
      )}

      {/* Main Drawer Aside */}
      <aside style={{
        width: '260px',
        backgroundColor: 'var(--bg-sidebar)',
        color: 'var(--text-inverse)',
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        zIndex: 100,
        transition: 'transform var(--transition-smooth)',
        transform: isMobile ? (isOpen ? 'translateX(0)' : 'translateX(-100%)') : 'translateX(0)',
        boxShadow: isMobile && isOpen ? 'var(--shadow-glass)' : 'none'
      }}>
        {/* Brand Header Verbatim from Figma Blueprint */}
        <div style={{
          padding: '24px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Orange Link/Chain Icon extracted directly from the Figma frames */}
            <LinkIcon size={24} style={{ color: 'var(--accent-orange)', transform: 'rotate(-45deg)' }} strokeWidth={3} />
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', letterSpacing: '-0.3px' }}>
              Productr
            </span>
          </div>

          {/* Close button inside drawer for mobile screens */}
          {isMobile && (
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: 'white',
                padding: '6px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Integrated Search Bar with literal string "Search" */}
        <div style={{ padding: '0 20px 16px 20px' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', color: '#6C757D' }} />
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px 10px 36px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '6px',
                color: 'white',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'all var(--transition-fast)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--accent-orange)';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.09)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
              }}
            />
          </div>
        </div>

        {/* Navigation Links Verbatim: Home & Products */}
        <nav style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
          <NavLink
            to="/dashboard"
            onClick={() => isMobile && onClose?.()}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '6px',
              color: isActive ? 'white' : '#A0AEC0',
              backgroundColor: isActive ? 'var(--primary-brand)' : 'transparent',
              fontWeight: isActive ? 600 : 500,
              fontSize: '0.95rem',
              textDecoration: 'none',
              transition: 'all var(--transition-fast)'
            })}
          >
            <Home size={20} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => isMobile && onClose?.()}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '6px',
              color: isActive ? 'white' : '#A0AEC0',
              backgroundColor: isActive ? 'var(--primary-brand)' : 'transparent',
              fontWeight: isActive ? 600 : 500,
              fontSize: '0.95rem',
              textDecoration: 'none',
              transition: 'all var(--transition-fast)'
            })}
          >
            <ShoppingBag size={20} />
            <span>Products</span>
          </NavLink>
        </nav>

        {/* Footer Trigger */}
        <div style={{
          padding: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              backgroundColor: 'var(--primary-brand)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: 'white'
            }}>
              P
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, margin: 0, color: 'white' }}>
                Store View
              </p>
              <span style={{ fontSize: '0.7rem', color: '#6C757D' }}>Internal Portal</span>
            </div>
          </div>

          <button
            onClick={onLogout}
            title="Logout"
            style={{
              background: 'none',
              border: 'none',
              color: '#6C757D',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#ff6b6b'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#6C757D'}
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>
    </>
  );
}
