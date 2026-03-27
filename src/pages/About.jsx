import React from 'react';

const About = () => {
  return (
    <div className="animate-fade-in">
      {/* Brand Hero */}
      <section style={{ 
        height: '60vh', 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'url("https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1920") center/cover no-repeat'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container" style={{ position: 'relative', color: 'white', textAlign: 'center' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
            Our <span style={{ color: 'var(--accent-gold)' }}>Vision</span>
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            To redefine how the world sees and is seen, blending unparalleled craftsmanship with visionary aesthetics.
          </p>
        </div>
      </section>

      {/* Story Text */}
      <section className="container" style={{ padding: '6rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '4rem', alignItems: 'center' }}>
           <h2 style={{ fontSize: '3rem', lineHeight: '1.1' }}>
             Crafting <br /> <span style={{ color: 'var(--accent-gold)' }}>Clarity</span> <br /> Since 2024
           </h2>
           <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
             <p style={{ marginBottom: '1.5rem' }}>
               Vision Gallery started with a simple idea: that premium eyewear shouldn't be a luxury reserved for a few. We engineer our frames using aerospace-grade titanium and hand-polished acetate to create silhouettes that define generations.
             </p>
             <p>
               Whether you need high-index corrective lenses or fashion-forward UV protection, our curated collections ensure that every pair of glasses leaving our gallery is a masterpiece of ophthalmic design.
             </p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
