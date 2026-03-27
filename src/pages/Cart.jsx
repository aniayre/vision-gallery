import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const tax = cartTotal * 0.08;
  const shipping = cartTotal > 0 ? 15 : 0;
  const finalTotal = cartTotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 2rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Shopping <span style={{ color: 'var(--accent-gold)' }}>Cart</span></h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {cart.map((item) => (
            <div key={item.id} className="glass-panel" style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem' }}>
              <img src={item.images[0]} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px', backgroundColor: 'white' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: '#ff4d4d' }}><Trash2 size={20} /></button>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{item.brand}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--glass-border)', padding: '0.2rem 0.5rem', borderRadius: '50px' }}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                  </div>
                  <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '120px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 600 }}>
             <span>Total</span>
             <span>${finalTotal.toFixed(2)}</span>
          </div>
          <button className="btn btn-gold" style={{ width: '100%', fontSize: '1.1rem' }}>Proceed to Checkout <ArrowRight size={20} /></button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
