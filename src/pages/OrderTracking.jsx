import React from 'react';
import { CheckCircle, Truck, Package, Clock } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';

const OrderTracking = () => {
  const { id } = useParams();
  // Mock tracking state
  const currentStep = 2; // Processing=1, Shipped=2, Delivered=3

  const steps = [
    { title: 'Order Placed', desc: 'We have received your order', icon: <Clock size={24} /> },
    { title: 'Processing', desc: 'Your lenses are being cut & fitted', icon: <Package size={24} /> },
    { title: 'Shipped', desc: 'Your order is on the way', icon: <Truck size={24} /> },
    { title: 'Delivered', desc: 'Enjoy your new vision', icon: <CheckCircle size={24} /> }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '5rem 2rem', maxWidth: '800px' }}>
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Tracking <span style={{ color: 'var(--accent-gold)' }}>{id || 'ORD-98234'}</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem' }}>Estimated Delivery: 2 Days</p>

        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: '4rem' }}>
           {/* Progress Line */}
           <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '4px', background: 'var(--glass-border)', zIndex: 1 }}></div>
           <div style={{ position: 'absolute', top: '24px', left: '10%', right: `${100 - (currentStep * 33.3)}%`, height: '4px', background: 'var(--accent-gold)', zIndex: 1, transition: 'right 1s ease' }}></div>

           {steps.map((step, idx) => (
             <div key={idx} style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '25%' }}>
               <div style={{ 
                 width: '50px', height: '50px', borderRadius: '50%', 
                 background: idx <= currentStep ? 'var(--accent-gold)' : 'var(--bg-primary)', 
                 color: idx <= currentStep ? 'white' : 'var(--text-secondary)',
                 display: 'flex', alignItems: 'center', justifyContent: 'center',
                 marginBottom: '1rem',
                 border: `4px solid ${idx <= currentStep ? 'var(--bg-secondary)' : 'var(--glass-border)'}`,
                 boxShadow: idx <= currentStep ? '0 0 15px rgba(207, 168, 86, 0.4)' : 'none'
               }}>
                 {step.icon}
               </div>
               <h4 style={{ fontWeight: 600, marginBottom: '0.2rem', color: idx <= currentStep ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{step.title}</h4>
               <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{step.desc}</p>
             </div>
           ))}
        </div>

        <Link to="/products" className="btn btn-outline" style={{ marginTop: '2rem' }}>Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderTracking;
