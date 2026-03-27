import { useState } from 'react';
import { mockProducts } from '../data/mockData';
import { Edit2, Trash2, Plus, Users, LayoutGrid, DollarSign } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('inventory');
  
  const stats = [
    { title: 'Total Revenue', count: '$12,400', icon: <DollarSign size={24} /> },
    { title: 'Active Orders', count: '45', icon: <LayoutGrid size={24} /> },
    { title: 'Total Clients', count: '891', icon: <Users size={24} /> }
  ];

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - var(--nav-height))', backgroundColor: 'var(--bg-primary)', transition: 'background-color 0.3s' }}>
      {/* Admin Sidebar */}
      <aside style={{ width: '250px', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', padding: '2rem 1rem', borderRight: '1px solid var(--glass-border)' }}>
        <h2 style={{ color: 'var(--accent-gold)', marginBottom: '3rem', textAlign: 'center', letterSpacing: '2px' }}>ADMIN PANEL</h2>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li>
            <button 
              onClick={() => setActiveTab('inventory')}
              style={{ padding: '1rem', width: '100%', textAlign: 'left', borderRadius: '8px', backgroundColor: activeTab === 'inventory' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'inventory' ? 'var(--accent-gold)' : 'var(--text-primary)' }}>
              Inventory
            </button>
          </li>
          <li>
            <button 
              onClick={() => setActiveTab('orders')}
              style={{ padding: '1rem', width: '100%', textAlign: 'left', borderRadius: '8px', backgroundColor: activeTab === 'orders' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'orders' ? 'var(--accent-gold)' : 'var(--text-primary)' }}>
              Recent Orders
            </button>
          </li>
          <li>
            <button 
               onClick={() => setActiveTab('users')}
              style={{ padding: '1rem', width: '100%', textAlign: 'left', borderRadius: '8px', backgroundColor: activeTab === 'users' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'users' ? 'var(--accent-gold)' : 'var(--text-primary)' }}>
              Manage Users
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Panel */}
      <div style={{ flex: 1, padding: '3rem', color: 'var(--text-primary)' }}>
        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
           {stats.map((s, idx) => (
             <div key={idx} style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '1.5rem', transition: 'background-color 0.3s' }}>
                <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-gold)' }}>
                  {s.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--text-primary)' }}>{s.count}</h3>
                  <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{s.title}</p>
                </div>
             </div>
           ))}
        </div>

        {/* Active View */}
        {activeTab === 'inventory' && (
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
               <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Product Inventory</h2>
               <button className="btn btn-gold" style={{ padding: '0.8rem 1.5rem', fontSize: '0.9rem' }}><Plus size={16} /> Add Product</button>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                 <tr>
                   <th style={{ padding: '1rem', borderBottom: '2px solid var(--glass-border)' }}>ID</th>
                   <th style={{ padding: '1rem', borderBottom: '2px solid var(--glass-border)' }}>Product Details</th>
                   <th style={{ padding: '1rem', borderBottom: '2px solid var(--glass-border)' }}>Category</th>
                   <th style={{ padding: '1rem', borderBottom: '2px solid var(--glass-border)' }}>Price</th>
                   <th style={{ padding: '1rem', borderBottom: '2px solid var(--glass-border)', textAlign: 'right' }}>Actions</th>
                 </tr>
               </thead>
               <tbody>
                 {mockProducts.map(p => (
                   <tr key={p.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                     <td style={{ padding: '1rem' }}>#{p.id}</td>
                     <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={p.images[0]} alt={p.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                        <div>
                          <strong style={{ color: 'var(--text-primary)' }}>{p.name}</strong><br/>
                          <small style={{ color: 'var(--text-secondary)' }}>{p.brand}</small>
                        </div>
                     </td>
                     <td style={{ padding: '1rem' }}>{p.category}</td>
                     <td style={{ padding: '1rem' }}>${p.price.toFixed(2)}</td>
                     <td style={{ padding: '1rem', textAlign: 'right' }}>
                       <button style={{ marginRight: '1rem', color: '#007bff' }}><Edit2 size={18} /></button>
                       <button style={{ color: '#dc3545' }}><Trash2 size={18} /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}

        {/* Orders View */}
        {activeTab === 'orders' && (
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
             <h2 style={{ fontSize: '1.5rem', margin: '0 0 2rem 0' }}>Recent Orders (Mock)</h2>
             <p style={{ color: 'var(--text-secondary)' }}>No active real-time datastream connected in frontend-mock layout.</p>
          </div>
        )}
        
        {/* Users View */}
        {activeTab === 'users' && (
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
             <h2 style={{ fontSize: '1.5rem', margin: '0 0 2rem 0' }}>Registered Users (Mock)</h2>
             <p style={{ color: 'var(--text-secondary)' }}>Users are managed locally. In a fullstack app, an admin table would be rendered here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default Admin;
