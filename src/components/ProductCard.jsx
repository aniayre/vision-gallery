import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="glass-panel" style={{
      padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem',
      transition: 'transform var(--transition-normal), background-color 0.3s, border-color 0.3s, box-shadow 0.3s', 
      position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-secondary)'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ position: 'relative', height: '200px', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'var(--bg-primary)' }}>
        <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            onClick={() => toggleWishlist(product)}
            style={{ 
              background: 'var(--bg-secondary)', padding: '8px', borderRadius: '50%', cursor: 'pointer', 
              border: '1px solid var(--glass-border)', boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s, background-color 0.3s',
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.9)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Heart size={16} color={inWishlist ? "#ff4d4d" : "var(--text-primary)"} fill={inWishlist ? "#ff4d4d" : "transparent"} />
          </button>
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{product.brand}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            ★ {product.rating}
          </span>
        </div>
        <Link to={`/product/${product.id}`}><h3 style={{ fontSize: '1.2rem', margin: '0.5rem 0', color: 'var(--text-primary)' }}>{product.name}</h3></Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
           <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>${product.price.toFixed(2)}</span>
           {product.originalPrice && <span style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>${product.originalPrice.toFixed(2)}</span>}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <Link to={`/product/${product.id}`} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', display: 'flex', justifyContent: 'center' }}>
          <Eye size={18} /> View
        </Link>
        <button 
          onClick={() => addToCart(product)}
          className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
          <ShoppingCart size={18} /> Add
        </button>
      </div>
    </div>
  );
};
export default ProductCard;
