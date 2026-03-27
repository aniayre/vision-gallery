import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useState } from 'react';

const ProductDetails = () => {
  const { id } = useParams();
  const product = mockProducts.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  if (!product) {
    return <div className="container" style={{ padding: '5rem 2rem', textAlign: 'center' }}>Product not found <br /><Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>Go Back</Link></div>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        {/* Image Gallery */}
        <div className="glass-panel" style={{ padding: '1rem', position: 'sticky', top: '120px' }}>
          <img src={product.images[0]} alt={product.name} style={{ width: '100%', borderRadius: '12px', cursor: 'zoom-in' }} />
        </div>

        {/* Product Info */}
        <div>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ color: 'var(--accent-gold)', fontWeight: 600, fontSize: '1.1rem', letterSpacing: '1px' }}>{product.brand.toUpperCase()}</span>
            <h1 style={{ fontSize: '3rem', margin: '0.5rem 0' }}>{product.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.2rem', color: 'var(--accent-gold)' }}>★ {product.rating}</span>
              <span style={{ color: 'var(--text-secondary)' }}>({product.reviews} reviews)</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>${product.price.toFixed(2)}</span>
            {product.originalPrice && <span style={{ textDecoration: 'line-through', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>${product.originalPrice.toFixed(2)}</span>}
          </div>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '2rem' }}>
            {product.description}
          </p>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Key Features</h3>
            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
              {product.features.map((feature, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-gold)', borderRadius: '50%' }}></div>
                   {feature}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
            <button 
              onClick={handleAddToCart}
              className={`btn ${added ? 'btn-gold' : 'btn-primary'}`} 
              style={{ flex: 2, padding: '1.2rem', fontSize: '1.1rem' }}>
              <ShoppingCart size={20} /> {added ? 'Added to Cart!' : 'Add to Cart'}
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className="btn btn-outline glass-panel" style={{ flex: 1, padding: '1.2rem' }}>
              <Heart size={20} color={inWishlist ? "#ff4d4d" : "var(--text-primary)"} fill={inWishlist ? "#ff4d4d" : "transparent"} /> 
              {inWishlist ? 'Saved' : 'Wishlist'}
            </button>
          </div>

          {/* Value Props */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Truck size={24} color="var(--accent-gold)" />
                <div>
                  <h4 style={{ margin: 0 }}>Free Delivery</h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Enter code FREESHIP at checkout</p>
                </div>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <RotateCcw size={24} color="var(--accent-gold)" />
                <div>
                  <h4 style={{ margin: 0 }}>14 Days Return</h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No questions asked return policy</p>
                </div>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <ShieldCheck size={24} color="var(--accent-gold)" />
                <div>
                  <h4 style={{ margin: 0 }}>1 Year Warranty</h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full coverage on manufacturing defects</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDetails;
