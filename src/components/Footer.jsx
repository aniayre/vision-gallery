import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--text-primary)', color: 'white', padding: '4rem 2rem 2rem', marginTop: '4rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}><span style={{ color: 'var(--accent-gold)' }}>VISION</span> GALLERY</h2>
          <p style={{ color: '#aaa', marginBottom: '1.5rem' }}>Premium eyewear for the modern visionaries. See the world differently.</p>
          <div style={{ display: 'flex', gap: '1rem', color: 'var(--accent-gold)' }}>
            <a href="#" style={{textDecoration: 'none'}}>Instagram</a> | 
            <a href="#" style={{textDecoration: 'none'}}>Facebook</a> | 
            <a href="#" style={{textDecoration: 'none'}}>Twitter</a>
          </div>
        </div>
        
        <div>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-gold)' }}>Shop</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#aaa' }}>
            <li><Link to="/products">Sunglasses</Link></li>
            <li><Link to="/products">Eyeglasses</Link></li>
            <li><Link to="/products">Contact Lenses</Link></li>
          </ul>
        </div>

        <div>
           <h3 style={{ marginBottom: '1rem', color: 'var(--accent-gold)' }}>Contact</h3>
           <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#aaa' }}>
             <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><MapPin size={16} /> 123 Vision Avenue, NY 10001</li>
             <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Phone size={16} /> +1 (800) 123-4567</li>
             <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Mail size={16} /> support@visiongallery.com</li>
           </ul>
        </div>
      </div>
      <div style={{ textAlign: 'center', color: '#666', paddingTop: '2rem', borderTop: '1px solid #333' }}>
        <p>&copy; {new Date().getFullYear()} Vision Gallery. All rights reserved.</p>
      </div>
    </footer>
  );
};
export default Footer;
