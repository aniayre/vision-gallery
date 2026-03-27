import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Heart, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav className="glass-panel" style={{
        position: 'sticky', top: 0, zIndex: 1000, 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1rem 2rem', margin: '1rem', borderRadius: '50px'
      }}>
        {/* LOGO */}
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--accent-gold)' }}>VISION</span> GALLERY
        </Link>
        
        {/* DESKTOP NAV */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '2.5rem', fontWeight: 500, alignItems: 'center' }}>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/services" className="nav-link">Services</Link>
          
          {/* THE CSS DROPDOWN */}
          <div className="nav-dropdown-container" style={{ padding: '1rem 0', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <span className="nav-link">Products</span> <ChevronDown size={14} />
            <div className="nav-dropdown">
               <div className="dropdown-col">
                  <h4>Men</h4>
                  <ul>
                    <li><Link to="/products?gender=Men&category=Sunglasses">Sunglasses</Link></li>
                    <li><Link to="/products?gender=Men&category=Eyeglasses">Eyeglasses</Link></li>
                  </ul>
               </div>
               <div className="dropdown-col">
                  <h4>Women</h4>
                  <ul>
                    <li><Link to="/products?gender=Women&category=Sunglasses">Sunglasses</Link></li>
                    <li><Link to="/products?gender=Women&category=Eyeglasses">Eyeglasses</Link></li>
                  </ul>
               </div>
               <div className="dropdown-col">
                  <h4>Kids</h4>
                  <ul>
                    <li><Link to="/products?gender=Kids&category=Kids Glasses">Kids Glasses</Link></li>
                    <li><Link to="/products?gender=Kids&category=Sunglasses">Sunglasses</Link></li>
                  </ul>
               </div>
               <div className="dropdown-col">
                  <h4>Other</h4>
                  <ul>
                    <li><Link to="/products?category=Contact Lenses">Contact Lenses</Link></li>
                    <li><Link to="/products?category=Special Power">Special Power</Link></li>
                    <li><Link to="/products" style={{ color: 'var(--accent-gold)', fontWeight: 600, marginTop: '1rem' }}>View All →</Link></li>
                  </ul>
               </div>
            </div>
          </div>
          
          <Link to="/contact" className="nav-link">Contact</Link>
        </div>

        {/* ICONS / AUTH */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="desktop-nav"><Search size={20} color="var(--text-primary)" /></button>
          
          <Link to="/wishlist" className="desktop-nav">
            <div style={{ position: 'relative' }}>
              <Heart size={20} color="var(--text-primary)" />
              {wishlist.length > 0 && (
                <span style={{ position: 'absolute', top: '-8px', right: '-8px', backgroundColor: 'var(--accent-gold)', color: 'white', fontSize: '0.7rem', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>{wishlist.length}</span>
              )}
            </div>
          </Link>
          
          <Link to="/cart">
            <div style={{ position: 'relative', marginRight: '0.5rem' }}>
              <ShoppingBag size={20} color="var(--text-primary)" />
              {itemCount > 0 && (
                <span style={{ position: 'absolute', top: '-8px', right: '-8px', backgroundColor: 'var(--accent-gold)', color: 'white', fontSize: '0.7rem', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>{itemCount}</span>
              )}
            </div>
          </Link>

          {/* Hamburger Icon */}
          <button className="mobile-toggle" onClick={() => setMobileOpen(true)}>
             <Menu size={24} color="var(--text-primary)" />
          </button>
          
          <div className="desktop-nav" style={{ marginLeft: '1rem', paddingLeft: '1rem', borderLeft: '1px solid var(--glass-border)' }}>
            {currentUser ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                  <User size={20} color="var(--text-primary)" />
                  <span style={{ fontSize: '0.9rem', color: 'var(--accent-gold)' }}>{currentUser.name}</span>
                </Link>
                <button onClick={logout} style={{ display: 'flex', alignItems: 'center', color: '#ff4d4d' }}>
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/auth"><User size={20} color="var(--text-primary)" /></Link>
            )}
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div className={`mobile-menu-overlay ${mobileOpen ? 'active' : ''}`} onClick={closeMobile}></div>
      <div className={`mobile-drawer ${mobileOpen ? 'active' : ''}`}>
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-gold)' }}>MENU</span>
            <button onClick={closeMobile}><X size={24} color="var(--text-primary)" /></button>
         </div>
         <ul>
           <li><Link to="/" onClick={closeMobile}>Home</Link></li>
           <li><Link to="/about" onClick={closeMobile}>About</Link></li>
           <li><Link to="/services" onClick={closeMobile}>Services</Link></li>
           <li><Link to="/products" onClick={closeMobile}>All Products</Link></li>
           <li><Link to="/products?gender=Men" className="ml-sub" onClick={closeMobile}>- Men</Link></li>
           <li><Link to="/products?gender=Women" className="ml-sub" onClick={closeMobile}>- Women</Link></li>
           <li><Link to="/products?gender=Kids" className="ml-sub" onClick={closeMobile}>- Kids</Link></li>
           <li><Link to="/products?category=Contact Lenses" className="ml-sub" onClick={closeMobile}>- Contacts</Link></li>
           <li><Link to="/contact" onClick={closeMobile}>Contact</Link></li>
           <li style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}>
             {currentUser ? (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 <Link to="/profile" onClick={closeMobile} style={{ color: 'var(--accent-gold)' }}>My Profile</Link>
                 <button onClick={() => { logout(); closeMobile(); }} style={{ textAlign: 'left', fontSize: '1.2rem', color: '#ff4d4d' }}>Logout</button>
               </div>
             ) : (
               <Link to="/auth" onClick={closeMobile} style={{ color: 'var(--accent-gold)' }}>Login / Register</Link>
             )}
           </li>
         </ul>
      </div>
    </>
  );
};

export default Navbar;
