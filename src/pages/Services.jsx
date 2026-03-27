import React from 'react';
import { Stethoscope, Calendar, Tag, ShieldCheck } from 'lucide-react';

const Services = () => {
  return (
    <div className="animate-fade-in">
      <div style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-tertiary)', transition: 'background-color 0.3s' }}>
        <h1 style={{ fontSize: '3.5rem', margin: '0 0 1rem 0', color: 'var(--text-primary)' }}>Our <span style={{ color: 'var(--accent-gold)' }}>Services</span></h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Beyond premium frames, we offer comprehensive eye care solutions.</p>
      </div>

      <div className="container" style={{ padding: '4rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
           
           {/* Eye Checkup Feature Layer */}
           <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', backgroundColor: 'var(--bg-secondary)' }}>
             <div style={{ background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
               <Stethoscope size={40} color="var(--accent-gold)" />
             </div>
             <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Comprehensive Eye Exams</h2>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>State-of-the-art diagnostic equipment mapping your visual acuity. Our optometrists ensure your absolute health and perfect prescription mapping.</p>
             <ul style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 500 }}>
               <li>✓ Retinal Imaging</li>
               <li>✓ Glaucoma Screening</li>
               <li>✓ Contact Lens Fittings</li>
             </ul>
           </div>

           {/* Appointment Booking Simulation */}
           <div className="glass-panel" style={{ padding: '3rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--glass-border)' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
               <Calendar size={32} color="var(--accent-gold)" />
               <h2 style={{ margin: 0, color: 'var(--text-primary)' }}>Book an Appointment</h2>
             </div>
             <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               <input type="text" placeholder="Full Name" className="glass-panel" style={{ padding: '1rem', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
               <input type="date" className="glass-panel" style={{ padding: '1rem', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
               <select className="glass-panel" style={{ padding: '1rem', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
                  <option value="store_1">123 Vision Avenue, NY</option>
                  <option value="store_2">456 Clarity Boulevard, CA</option>
               </select>
               <button type="button" onClick={() => alert('Appointment Request Submitted Successfully!')} className="btn btn-gold" style={{ marginTop: '1rem', padding: '1rem' }}>Confirm Slot</button>
             </form>
           </div>
           
           {/* Offers Panel */}
           <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', backgroundColor: 'var(--bg-secondary)' }}>
             <div style={{ background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
               <Tag size={40} color="var(--accent-gold)" />
             </div>
             <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Exclusive Offers</h2>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>Upgrade your vision and save automatically.</p>
             <div style={{ border: '2px dashed var(--accent-gold)', background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', width: '100%', marginBottom: '1rem' }}>
               <h4 style={{ color: 'var(--accent-gold)', margin: 0 }}>BOGO50</h4>
               <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>Buy One, Get One 50% Off</p>
             </div>
             <div style={{ border: '2px dashed #4bb543', background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', width: '100%' }}>
               <h4 style={{ color: '#4bb543', margin: 0 }}>FREEEXAM</h4>
               <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>Free exam with $150+ purchase</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
