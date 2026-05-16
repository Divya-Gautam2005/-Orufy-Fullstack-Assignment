import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar.jsx';
import Header from '../components/Header.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductModal from '../components/ProductModal.jsx';
import DeleteConfirmModal from '../components/DeleteConfirmModal.jsx';
import { PackageX, Loader2, Sparkles, CheckCircle, X } from 'lucide-react';

const fallbackProductsData = [
  {
    _id: 'mock-1',
    name: 'Premium Roasted Coffee Beans',
    sku: 'COF-RST-101',
    category: 'Beverages',
    price: 24.99,
    stock: 250,
    status: 'Published',
    ownerEmail: 'admin@orufy.com', // Seed with a dummy email
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format&fit=crop&q=80'
  }
];

export default function Dashboard({ onLogout, user }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  
  const [activeTab, setActiveTab] = useState('Published');
  const [searchTerm, setSearchTerm] = useState('');

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Persistent Local state for offline mutation support
  const [localList, setLocalList] = useState(() => {
    const saved = localStorage.getItem('orufy_offline_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return fallbackProductsData;
      }
    }
    return fallbackProductsData;
  });

  // Sync offline data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('orufy_offline_data', JSON.stringify(localList));
  }, [localList]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  
  // Toast Notification state
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 4000);
  };

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    const userEmail = user?.credential || 'admin@orufy.com';
    
    try {
      const response = await axios.get('http://localhost:5000/api/products', {
        params: {
          status: activeTab,
          search: searchTerm.trim() || undefined,
          ownerEmail: userEmail // Backend should filter by this if implemented
        }
      });
      // Even if backend isn't filtering properly yet, we filter on client to guarantee UI requirement
      const myProducts = response.data.filter(p => !p.ownerEmail || p.ownerEmail === userEmail);
      setProducts(myProducts);
      setIsOfflineMode(false);
    } catch (err) {
      console.warn('Network error. Offline mode enabled.');
      setIsOfflineMode(true);
      
      const filtered = localList.filter(item => {
        // Only show products owned by the current user
        const isOwner = item.ownerEmail === userEmail;
        const matchesTab = item.status === activeTab;
        const matchesSearch = searchTerm.trim() === '' || 
          (item.name && item.name.toLowerCase().includes(searchTerm.trim().toLowerCase())) ||
          (item.sku && item.sku.toLowerCase().includes(searchTerm.trim().toLowerCase())) ||
          (item.category && item.category.toLowerCase().includes(searchTerm.trim().toLowerCase())) ||
          (item.brand && item.brand.toLowerCase().includes(searchTerm.trim().toLowerCase()));
        return isOwner && matchesTab && matchesSearch;
      });
      setProducts(filtered);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 150);
    return () => clearTimeout(timer);
  }, [activeTab, searchTerm, localList, user]);

  const handleSaveProduct = async (productData) => {
    const userEmail = user?.credential || 'admin@orufy.com';
    const payload = { ...productData, ownerEmail: userEmail };
    
    if (!isOfflineMode) {
      try {
        if (editingProduct) {
          await axios.put(`http://localhost:5000/api/products/${editingProduct._id}`, payload);
          showToast('Product updated Successfully');
        } else {
          await axios.post('http://localhost:5000/api/products', payload);
          showToast('Product added Successfully');
        }
        fetchProducts();
        return;
      } catch (err) {
        console.warn('Fallback saving locally');
      }
    }

    if (editingProduct) {
      setLocalList(prev => prev.map(item => item._id === editingProduct._id ? { ...item, ...payload } : item));
      showToast('Product updated Successfully');
    } else {
      const newItem = {
        ...payload,
        _id: 'local-' + Date.now(),
        status: payload.status || 'Published'
      };
      setLocalList(prev => [newItem, ...prev]);
      showToast('Product added Successfully');
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    if (!isOfflineMode) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${productToDelete._id}`);
        setIsDeleteOpen(false);
        setProductToDelete(null);
        showToast('Product deleted Successfully');
        fetchProducts();
        return;
      } catch (err) {
        console.warn('Fallback deletion');
      }
    }

    setLocalList(prev => prev.filter(item => item._id !== productToDelete._id));
    setIsDeleteOpen(false);
    setProductToDelete(null);
    showToast('Product deleted Successfully');
  };

  const handleTogglePublish = async (id) => {
    if (!isOfflineMode) {
      try {
        await axios.patch(`http://localhost:5000/api/products/${id}/publish`);
        fetchProducts();
        return;
      } catch (err) {
        console.warn('Fallback status toggle');
      }
    }

    setLocalList(prev => prev.map(item => {
      if (item._id === id) {
        return { ...item, status: item.status === 'Published' ? 'Unpublished' : 'Published' };
      }
      return item;
    }));
  };

  return (
    <div className="app-container" style={{ backgroundColor: '#F8F9FA' }}>
      <Sidebar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onLogout={onLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-content-area">
        <Header
          onAddProduct={handleAddClick}
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        />

        <main className="content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderBottom: '1px solid #E2E8F0', marginBottom: '24px', flexWrap: 'wrap', gap: '12px'
          }}>
            <div style={{ display: 'flex', gap: '20px', overflowX: 'auto' }}>
              <button
                onClick={() => setActiveTab('Published')}
                style={{
                  background: 'none', border: 'none', padding: '12px 4px', fontSize: '1rem',
                  fontWeight: activeTab === 'Published' ? 700 : 500,
                  color: activeTab === 'Published' ? '#3F00E5' : '#64748B',
                  borderBottom: `3px solid ${activeTab === 'Published' ? '#3F00E5' : 'transparent'}`,
                  cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap'
                }}
              >
                Published Products
              </button>

              <button
                onClick={() => setActiveTab('Unpublished')}
                style={{
                  background: 'none', border: 'none', padding: '12px 4px', fontSize: '1rem',
                  fontWeight: activeTab === 'Unpublished' ? 700 : 500,
                  color: activeTab === 'Unpublished' ? '#3F00E5' : '#64748B',
                  borderBottom: `3px solid ${activeTab === 'Unpublished' ? '#3F00E5' : 'transparent'}`,
                  cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap'
                }}
              >
                Unpublished Products
              </button>
            </div>
            
            {/* Show which user's inventory this is */}
            <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 600 }}>
              Inventory for <span style={{ color: '#1E1E2D' }}>{user?.credential || 'Admin'}</span>
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: '12px', color: '#3F00E5' }}>
              <Loader2 size={36} className="spinner" style={{ animation: 'spin 1s linear infinite' }} />
              <span style={{ fontWeight: 600, color: '#64748B', fontSize: '0.9rem' }}>Loading inventory records...</span>
            </div>
          ) : products.length === 0 ? (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1,
              textAlign: 'center', padding: '40px 16px', backgroundColor: '#ffffff', borderRadius: '14px', border: '1px dashed #CBD5E1'
            }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#F1F5F9', color: '#94A3B8',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'
              }}>
                <PackageX size={28} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#1E1E2D', marginBottom: '6px' }}>
                No {activeTab} Products Found
              </h3>
              <p style={{ color: '#64748B', maxWidth: '380px', fontSize: '0.85rem', marginBottom: '20px' }}>
                {searchTerm 
                  ? `No records matching "${searchTerm}" found in ${activeTab}.` 
                  : `Your list currently has no ${activeTab.toLowerCase()} products available.`}
              </p>
              <button onClick={handleAddClick} style={{ 
                padding: '10px 18px', borderRadius: '8px', border: 'none', backgroundColor: '#3F00E5', color: 'white', 
                fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' 
              }}>
                <Sparkles size={16} /> Create New Product
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', paddingBottom: '80px'
            }}>
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  onTogglePublish={handleTogglePublish}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Floating Toast Notification matching Figma exactly */}
      {toast.show && (
        <div style={{
          position: 'fixed', bottom: '32px', left: '50%', transform: 'translateX(-50%)', zIndex: 9999,
          backgroundColor: '#ffffff', border: '1px solid #E2E8F0', borderRadius: '8px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div style={{ backgroundColor: '#00D000', borderRadius: '4px', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={16} color="white" />
          </div>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1E1E2D' }}>{toast.message}</span>
          <button onClick={() => setToast({ show: false, message: '' })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', color: '#94A3B8' }}>
            <X size={16} />
          </button>
        </div>
      )}

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        initialData={editingProduct}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        productName={productToDelete?.name}
      />
    </div>
  );
}
