import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you shortly.');
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Get in <span style={{ color: 'var(--accent-gold)' }}>Touch</span></h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Have questions about our eyewear, your order, or just want to say hello? Our team is here to help.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '4rem', alignItems: 'start' }}>
        {/* Contact Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
             <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '50%' }}>
               <MapPin size={24} color="var(--accent-gold)" />
             </div>
             <div>
               <h3 style={{ marginBottom: '0.2rem' }}>Visit Us</h3>
               <p style={{ color: 'var(--text-secondary)' }}>123 Vision Avenue<br />New York, NY 10001</p>
             </div>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
             <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '50%' }}>
               <Phone size={24} color="var(--accent-gold)" />
             </div>
             <div>
               <h3 style={{ marginBottom: '0.2rem' }}>Call Us</h3>
               <p style={{ color: 'var(--text-secondary)' }}>+1 (800) 123-4567<br />Mon-Fri 9am-6pm EST</p>
             </div>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
             <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '50%' }}>
               <Mail size={24} color="var(--accent-gold)" />
             </div>
             <div>
               <h3 style={{ marginBottom: '0.2rem' }}>Email Us</h3>
               <p style={{ color: 'var(--text-secondary)' }}>support@visiongallery.com<br />24/7 Support</p>
             </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-panel" style={{ padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Send a Message</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 <label>First Name</label>
                 <input type="text" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} placeholder="John" />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 <label>Last Name</label>
                 <input type="text" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} placeholder="Doe" />
               </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               <label>Email</label>
               <input type="email" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} placeholder="john@example.com" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               <label>Message</label>
               <textarea rows="5" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', resize: 'vertical' }} placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '1rem 2rem', marginTop: '1rem' }}>
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Contact;
