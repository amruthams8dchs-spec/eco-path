import React from 'react';
import { Coffee, GraduationCap, Ticket, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const rewardsData = [
  { id: 1, title: 'Free Coffee', description: 'Cafeteria coupon for 1 free beverage', cost: 500, icon: <Coffee size={32} color="#f59e0b" /> },
  { id: 2, title: 'Campus Store 10%', description: 'Discount on eco-friendly merchandise', cost: 1200, icon: <GraduationCap size={32} color="#3b82f6" /> },
  { id: 3, title: 'Metro Day Pass', description: 'Public transport free for 24 hours', cost: 2500, icon: <Ticket size={32} color="var(--emerald-400)" /> },
  { id: 4, title: 'Earth Guardian Badge', description: 'Exclusive profile badge & NFT', cost: 5000, icon: <Shield size={32} color="var(--neon-green)" /> },
];

const Rewards = () => {
  return (
    <section id="rewards" style={{ padding: 'var(--spacing-xl) 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            Redeem <span className="text-gradient">Rewards</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Exchange your Green Coins for real-world perks.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {rewardsData.map((reward, index) => (
            <motion.div 
              key={reward.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
            >
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'rgba(255,255,255,0.05)', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                marginBottom: '1.5rem',
                border: '1px solid var(--glass-border)'
              }}>
                {reward.icon}
              </div>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{reward.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>
                {reward.description}
              </p>
              
              <button style={{ 
                width: '100%', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                background: 'rgba(16, 185, 129, 0.1)', 
                border: '1px solid var(--emerald-500)',
                color: 'var(--emerald-400)',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all var(--transition-fast)'
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'var(--emerald-500)'; e.currentTarget.style.color = 'white'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'; e.currentTarget.style.color = 'var(--emerald-400)'; }}
              >
                Redeem for {reward.cost}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rewards;
