import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Fallbacks if cart is somehow empty or tax calculations fail
  const totalRaw = isNaN(cartTotal) ? 0 : cartTotal;
  const tax = totalRaw * 0.08;
  const shipping = totalRaw > 0 ? 15 : 0;
  const finalTotal = totalRaw + tax + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    // Simulate real-world external checkout processing payload.
    setTimeout(() => {
      clearCart();
      navigate('/track/ORD-98234');
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="container animate-fade-in" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <CheckCircle size={80} color="var(--accent-gold)" style={{ margin: '0 auto 2rem' }} />
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Order Confirmed!</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Payment verified. Redirecting to tracking payload...</p>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 2rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Secure <span style={{ color: 'var(--accent-gold)' }}>Checkout</span></h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Shipping Address Container */}
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Shipping Address</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input type="text" placeholder="First Name" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="Last Name" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="Address Line 1" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="City" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="ZIP Code" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="tel" placeholder="Phone Number" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
            </div>
          </div>

          {/* Indestructible Payment Container */}
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>Payment Options</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Please select your preferred funding source (Mock Mode).</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {/* Fixed Card Panel */}
               <div 
                 onClick={() => setPaymentMethod('card')}
                 style={{ 
                   padding: '1.5rem', cursor: 'pointer', borderRadius: '8px',
                   border: `2px solid ${paymentMethod === 'card' ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
                   backgroundColor: paymentMethod === 'card' ? 'var(--bg-primary)' : 'transparent',
                   transition: 'all 0.3s ease'
                 }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                   <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     {paymentMethod === 'card' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></div>}
                   </div>
                   <CreditCard size={24} color="var(--text-primary)" />
                   <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)' }}>Credit or Debit Card</h4>
                 </div>
                 
                 {paymentMethod === 'card' && (
                   <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                      <input type="text" placeholder="Card Number (4111 ....)" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                      <input type="text" placeholder="MM/YY" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                      <input type="text" placeholder="CVV" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                   </div>
                 )}
               </div>

               {/* Fixed UPI Panel */}
               <div 
                 onClick={() => setPaymentMethod('upi')}
                 style={{ 
                   padding: '1.5rem', cursor: 'pointer', borderRadius: '8px',
                   border: `2px solid ${paymentMethod === 'upi' ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
                   backgroundColor: paymentMethod === 'upi' ? 'var(--bg-primary)' : 'transparent',
                   transition: 'all 0.3s ease'
                 }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                   <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     {paymentMethod === 'upi' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></div>}
                   </div>
                   <Smartphone size={24} color="var(--text-primary)" />
                   <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)' }}>UPI / Wallets</h4>
                 </div>
                 
                 {paymentMethod === 'upi' && (
                   <div className="animate-fade-in" style={{ marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                      <input type="text" placeholder="Enter Virtual Payment Address" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                   </div>
                 )}
               </div>

            </div>
          </div>
          <button type="submit" className="btn btn-gold" style={{ padding: '1.5rem', fontSize: '1.2rem', fontWeight: 600 }}>Pay ${finalTotal.toFixed(2)}</button>
        </form>

        <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '120px', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Items Subtotal</span>
              <span style={{ color: 'var(--text-primary)' }}>${totalRaw.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Estimated Tax (8%)</span>
              <span style={{ color: 'var(--text-primary)' }}>${tax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Standard Shipping</span>
              <span style={{ color: 'var(--text-primary)' }}>${shipping.toFixed(2)}</span>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
             <span>Final Total</span>
             <span style={{ color: 'var(--accent-gold)' }}>${finalTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Checkout;
