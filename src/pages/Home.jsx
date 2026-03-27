import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockData';

const Home = () => {
  const trendingProducts = mockProducts.filter(p => p.isTrending).slice(0, 4);
  const homeCategories = [
    { title: "Men's Collection", gender: "Men", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800" },
    { title: "Women's Collection", gender: "Women", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800" },
    { title: "Kids' Collection", gender: "Kids", img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ 
        height: '80vh', 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        background: 'url("https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=1920") center/cover no-repeat'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container" style={{ position: 'relative', color: '#fff' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', maxWidth: '600px' }}>
            See The World <br /><span style={{ color: 'var(--accent-gold)' }}>Differently.</span>
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '500px', color: '#eaeaea' }}>
            Discover our premium collection of sunglasses and eyeglasses designed for the modern visionary.
          </p>
          <Link to="/products" className="btn btn-gold" style={{ fontSize: '1.1rem' }}>
            Shop the Collection <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container" style={{ padding: '5rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>Explore <span style={{ color: 'var(--accent-gold)' }}>Eyewear</span></h2>
          <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {homeCategories.map((cat, idx) => (
            <Link to={`/products?gender=${cat.gender}`} key={idx} className="glass-panel" style={{ 
              height: '350px', 
              position: 'relative', 
              overflow: 'hidden', 
              display: 'flex', 
              alignItems: 'flex-end',
              padding: '2rem',
              backgroundImage: `url(${cat.img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              border: 'none'
             }}>
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 1, transition: '0.3s' }} className="hover-darken"></div>
              <h3 style={{ position: 'relative', zIndex: 2, color: 'white', fontSize: '1.8rem', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {cat.title} <ArrowRight size={24} color="var(--accent-gold)" />
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section style={{ backgroundColor: 'var(--bg-tertiary)', padding: '5rem 0', transition: 'background-color 0.3s' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
             <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Trending <span style={{ color: 'var(--accent-gold)' }}>Now</span></h2>
             <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Curated selections of our most coveted pieces this season.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
