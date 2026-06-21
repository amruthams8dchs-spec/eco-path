import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative',
      paddingTop: '80px'
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '50px',
              color: 'var(--neon-green)',
              fontWeight: '500',
              marginBottom: '2rem',
              fontSize: '0.875rem'
            }}
          >
            <Activity size={16} />
            <span>AI-Powered Sustainability Engine 2.0 Live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: '4rem', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}
          >
            Travel Smart. Earn Green. <br />
            <span className="text-gradient">Save Earth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}
          >
            A smart carbon-conscious commuter platform that encourages eco-friendly travel habits through real-time AI transport detection and Green Coin rewards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}
          >
            <a href="#detect" className="btn-primary">
              Launch Detection <ArrowRight size={20} />
            </a>
            <a href="#dashboard" className="btn-secondary">
              View Stats
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: 'var(--emerald-600)',
        filter: 'blur(150px)',
        opacity: 0.15,
        borderRadius: '50%',
        zIndex: 0
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '400px',
        height: '400px',
        background: 'var(--neon-green)',
        filter: 'blur(200px)',
        opacity: 0.1,
        borderRadius: '50%',
        zIndex: 0
      }}></div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem !important;
          }
        }
      `}} />
    </section>
  );
};

export default Hero;
