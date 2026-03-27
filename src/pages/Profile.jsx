import { useAuth } from '../context/AuthContext';
import { Navigate, Link } from 'react-router-dom';
import { User, Package, MapPin, LogOut } from 'lucide-react';

const Profile = () => {
  const { currentUser, logout } = useAuth();

  if (!currentUser) return <Navigate to="/auth" />;

  const dummyOrders = [
    { id: 'ORD-98234', date: '2023-10-24', total: 189.00, status: 'Processing' },
    { id: 'ORD-44512', date: '2023-08-12', total: 65.00, status: 'Delivered' }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 2rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>My <span style={{ color: 'var(--accent-gold)' }}>Account</span></h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '3rem' }}>
        {/* Sidebar Nav */}
        <aside className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', fontWeight: 700 }}>
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <h3 style={{ fontSize: '1.2rem' }}>{currentUser.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{currentUser.email}</p>
          </div>
          
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', border: 'none' }}><User size={18} /> Profil Details</button></li>
            <li><button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', border: 'none' }}><Package size={18} /> Orders</button></li>
            <li><button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', border: 'none' }}><MapPin size={18} /> Addresses</button></li>
            <li style={{ marginTop: '2rem' }}><button onClick={logout} className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', color: '#ff4d4d', borderColor: '#ff4d4d' }}><LogOut size={18} /> Logout</button></li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
             <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Order History</h2>
             <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
               <thead>
                 <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--glass-border)' }}>
                   <th style={{ padding: '1rem 0' }}>Order ID</th>
                   <th style={{ padding: '1rem 0' }}>Date</th>
                   <th style={{ padding: '1rem 0' }}>Status</th>
                   <th style={{ padding: '1rem 0' }}>Total</th>
                   <th style={{ padding: '1rem 0' }}>Action</th>
                 </tr>
               </thead>
               <tbody>
                 {dummyOrders.map(order => (
                   <tr key={order.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                     <td style={{ padding: '1rem 0', fontWeight: 600 }}>{order.id}</td>
                     <td style={{ padding: '1rem 0' }}>{order.date}</td>
                     <td style={{ padding: '1rem 0', color: order.status === 'Processing' ? 'var(--accent-gold)' : '#4bb543' }}>{order.status}</td>
                     <td style={{ padding: '1rem 0' }}>${order.total.toFixed(2)}</td>
                     <td style={{ padding: '1rem 0' }}><Link to={`/track/${order.id}`} style={{ textDecoration: 'underline' }}>Track</Link></td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
             <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Saved Addresses</h2>
             <div style={{ border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '8px' }}>
               <h4 style={{ marginBottom: '0.5rem' }}>Home</h4>
               <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{currentUser.name}<br/>123 Main Street, Apt 4B<br/>New York, NY 10001<br/>United States</p>
               <div style={{ display: 'flex', gap: '1rem' }}>
                 <button style={{ color: 'var(--accent-gold)' }}>Edit</button>
                 <button style={{ color: '#ff4d4d' }}>Delete</button>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
