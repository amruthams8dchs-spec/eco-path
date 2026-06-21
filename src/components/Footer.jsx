import React from 'react';
import { Leaf, Globe, Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-tertiary)', padding: '3rem 0', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          <Leaf color="var(--neon-green)" />
          <span className="text-gradient">Eco-Path</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', marginBottom: '2rem' }}>
          Empowering the next generation of eco-conscious commuters with AI-driven sustainability tools.
        </p>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
          <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color='var(--neon-green)'} onMouseOut={(e) => e.currentTarget.style.color='var(--text-secondary)'}><Globe size={24} /></a>
          <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color='var(--neon-green)'} onMouseOut={(e) => e.currentTarget.style.color='var(--text-secondary)'}><Mail size={24} /></a>
          <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color='var(--neon-green)'} onMouseOut={(e) => e.currentTarget.style.color='var(--text-secondary)'}><MessageCircle size={24} /></a>
        </div>
        
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Eco-Path. Hackathon Prototype.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
