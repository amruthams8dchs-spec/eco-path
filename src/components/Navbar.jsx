import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // Default to true based on theme

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    // In a full implementation, you'd apply a 'light' class to the body to toggle variables
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1rem 0',
        transition: 'all 0.3s ease',
        background: isScrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--glass-border)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
          <Leaf color="var(--neon-green)" />
          <span className="text-gradient">Eco-Path</span>
        </a>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
          <a href="#detect" className="nav-link">AI Detection</a>
          <a href="#carpool" className="nav-link">Carpool</a>
          <a href="#dashboard" className="nav-link">Dashboard</a>
          <a href="#leaderboard" className="nav-link">Leaderboard</a>
          <a href="#rewards" className="nav-link">Rewards</a>
          
          <button onClick={toggleTheme} style={{ color: 'var(--text-primary)', marginLeft: '1rem' }}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle" 
          style={{ display: 'block', color: 'var(--text-primary)' }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Basic responsive styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .nav-link {
          color: var(--text-secondary);
          transition: color 0.2s;
          font-weight: 500;
        }
        .nav-link:hover {
          color: var(--neon-green);
        }
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}} />
    </motion.nav>
  );
};

export default Navbar;
