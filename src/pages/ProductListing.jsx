import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { mockProducts, PRODUCT_TYPES, GENDERS } from '../data/mockData';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ProductListing = () => {
  const location = useLocation();
  
  const [selectedType, setSelectedType] = useState('All');
  const [selectedGender, setSelectedGender] = useState('All');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const qGender = params.get('gender');
    const qType = params.get('category');
    
    setSelectedGender(qGender || 'All');
    setSelectedType(qType || 'All');
  }, [location.search]);

  // Combined Filtering Logic
  let filteredProducts = mockProducts;
  if (selectedType !== 'All') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedType);
  }
  if (selectedGender !== 'All') {
    filteredProducts = filteredProducts.filter(p => p.gender === selectedGender);
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 2rem' }}>
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our <span style={{ color: 'var(--accent-gold)' }}>Collection</span></h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore our wide range of premium eyewear tailored for every vision.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Sidebar Filters */}
        <aside className="glass-panel" style={{ width: '280px', padding: '2rem', position: 'sticky', top: '120px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: 600, fontSize: '1.2rem' }}>
            <Filter size={20} /> Filters
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Gender</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li style={{ cursor: 'pointer', fontWeight: selectedGender === 'All' ? 600 : 400, color: selectedGender === 'All' ? 'var(--accent-gold)' : 'var(--text-primary)' }} onClick={() => setSelectedGender('All')}>All</li>
              {GENDERS.map(g => (
                <li key={g} style={{ cursor: 'pointer', fontWeight: selectedGender === g ? 600 : 400, color: selectedGender === g ? 'var(--accent-gold)' : 'var(--text-primary)' }} onClick={() => setSelectedGender(g)}>{g}</li>
              ))}
            </ul>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Product Type</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li style={{ cursor: 'pointer', fontWeight: selectedType === 'All' ? 600 : 400, color: selectedType === 'All' ? 'var(--accent-gold)' : 'var(--text-primary)' }} onClick={() => setSelectedType('All')}>All Types</li>
              {PRODUCT_TYPES.map(type => (
                <li key={type} style={{ cursor: 'pointer', fontWeight: selectedType === type ? 600 : 400, color: selectedType === type ? 'var(--accent-gold)' : 'var(--text-primary)' }} onClick={() => setSelectedType(type)}>{type}</li>
              ))}
            </ul>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Price Range</h3>
            <input type="range" min="0" max="300" style={{ width: '100%', accentColor: 'var(--accent-gold)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
               <span>$0</span><span>$300+</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Showing {filteredProducts.length} results</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <SlidersHorizontal size={18} /> 
               <select style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)' }}>
                 <option>Sort by: Featured</option>
                 <option>Price: Low to High</option>
                 <option>Price: High to Low</option>
               </select>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
            {filteredProducts.length === 0 && (
              <p style={{ color: 'var(--text-secondary)' }}>No products found matching your criteria.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
