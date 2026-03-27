import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const tax = cartTotal * 0.08;
  const shipping = cartTotal > 0 ? 15 : 0;
  const finalTotal = cartTotal + tax + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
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
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Redirecting to tracking page...</p>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 2rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Secure <span style={{ color: 'var(--accent-gold)' }}>Checkout</span></h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Shipping Address */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Shipping Address</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input type="text" placeholder="First Name" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="Last Name" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="Address Line 1" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="City" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="text" placeholder="ZIP Code" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
              <input type="tel" placeholder="Phone Number" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
            </div>
          </div>

          {/* Explicit Payment Gateway Selection */}
          <div className="glass-panel" style={{ padding: '2rem', border: '2px solid var(--accent-gold)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Payment Gateway</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
               {/* Option 1: Card */}
               <div 
                 onClick={() => setPaymentMethod('card')}
                 style={{ 
                   padding: '1.5rem', cursor: 'pointer', borderRadius: '8px',
                   border: `2px solid ${paymentMethod === 'card' ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
                   backgroundColor: paymentMethod === 'card' ? 'rgba(207, 168, 86, 0.05)' : 'transparent',
                   transition: '0.3s ease'
                 }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: paymentMethod === 'card' ? '1.5rem' : '0' }}>
                   <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     {paymentMethod === 'card' && <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></div>}
                   </div>
                   <CreditCard size={28} color="var(--text-primary)" />
                   <h4 style={{ margin: 0, fontSize: '1.2rem' }}>Credit or Debit Card</h4>
                 </div>
                 
                 {paymentMethod === 'card' && (
                   <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <input type="text" placeholder="Card Number (0000 0000 0000 0000)" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'white', color: 'var(--text-primary)' }} />
                      <input type="text" placeholder="MM/YY" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'white', color: 'var(--text-primary)' }} />
                      <input type="text" placeholder="CVV" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'white', color: 'var(--text-primary)' }} />
                      <input type="text" placeholder="Name on Card" required style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'white', color: 'var(--text-primary)' }} />
                   </div>
                 )}
               </div>

               {/* Option 2: UPI */}
               <div 
                 onClick={() => setPaymentMethod('upi')}
                 style={{ 
                   padding: '1.5rem', cursor: 'pointer', borderRadius: '8px',
                   border: `2px solid ${paymentMethod === 'upi' ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
                   backgroundColor: paymentMethod === 'upi' ? 'rgba(207, 168, 86, 0.05)' : 'transparent',
                   transition: '0.3s ease'
                 }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: paymentMethod === 'upi' ? '1.5rem' : '0' }}>
                   <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     {paymentMethod === 'upi' && <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></div>}
                   </div>
                   <Smartphone size={28} color="var(--text-primary)" />
                   <h4 style={{ margin: 0, fontSize: '1.2rem' }}>UPI / Digital Wallets</h4>
                 </div>
                 
                 {paymentMethod === 'upi' && (
                   <div className="animate-fade-in">
                      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Enter your Virtual Payment Address (VPA)</p>
                      <input type="text" placeholder="username@bank" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'white', color: 'var(--text-primary)' }} />
                      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1024px-UPI-Logo-vector.svg.png" alt="UPI" style={{ height: '30px', opacity: 0.6 }} />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/1024px-Google_Pay_Logo.svg.png" alt="GPay" style={{ height: '30px', opacity: 0.6 }} />
                      </div>
                   </div>
                 )}
               </div>

            </div>
          </div>
          <button type="submit" className="btn btn-gold" style={{ padding: '1.2rem', fontSize: '1.2rem' }}>Complete Purchase</button>
        </form>

        <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '120px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 700 }}>
             <span>Total</span>
             <span>${finalTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Checkout;
