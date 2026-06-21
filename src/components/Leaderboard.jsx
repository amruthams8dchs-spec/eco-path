import React from 'react';
import { Trophy, Medal, ChevronUp, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const leaderboardData = [
  { rank: 1, name: 'Alex Rivera', coins: 12500, change: 'up', avatar: 'https://i.pravatar.cc/150?u=1' },
  { rank: 2, name: 'Sarah Chen', coins: 11200, change: 'same', avatar: 'https://i.pravatar.cc/150?u=2' },
  { rank: 3, name: 'Marcus Johnson', coins: 10850, change: 'up', avatar: 'https://i.pravatar.cc/150?u=3' },
  { rank: 4, name: 'Elena Rodriguez', coins: 9400, change: 'down', avatar: 'https://i.pravatar.cc/150?u=4' },
  { rank: 5, name: 'David Kim', coins: 8900, change: 'up', avatar: 'https://i.pravatar.cc/150?u=5' },
];

const Leaderboard = () => {
  return (
    <section id="leaderboard" style={{ padding: 'var(--spacing-xl) 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            Eco <span className="text-gradient">Champions</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Top users making the biggest impact this week</p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Top 3 Podium */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '1rem', marginBottom: '3rem', height: '250px' }}>
            {/* 2nd Place */}
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%' }}>
              <img src={leaderboardData[1].avatar} alt="2nd Place" style={{ width: 64, height: 64, borderRadius: '50%', border: '3px solid #cbd5e1', marginBottom: '1rem' }} />
              <div className="glass-panel" style={{ width: '100%', height: '120px', background: 'linear-gradient(to top, rgba(255,255,255,0.05), transparent)', borderBottom: 'none', borderRadius: '16px 16px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h4 style={{ fontSize: '1rem' }}>{leaderboardData[1].name}</h4>
                <p style={{ color: 'var(--neon-green)', fontWeight: 'bold' }}>{leaderboardData[1].coins}</p>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#cbd5e1' }}>2</span>
              </div>
            </motion.div>

            {/* 1st Place */}
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '35%', zIndex: 10 }}>
              <Trophy size={32} color="#fbbf24" style={{ marginBottom: '0.5rem' }} />
              <img src={leaderboardData[0].avatar} alt="1st Place" style={{ width: 80, height: 80, borderRadius: '50%', border: '4px solid #fbbf24', marginBottom: '1rem' }} />
              <div className="glass-panel" style={{ width: '100%', height: '160px', background: 'linear-gradient(to top, rgba(251, 191, 36, 0.15), rgba(251, 191, 36, 0.05))', borderBottom: 'none', borderTopColor: 'rgba(251, 191, 36, 0.3)', borderRadius: '16px 16px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h4 style={{ fontSize: '1.125rem' }}>{leaderboardData[0].name}</h4>
                <p style={{ color: 'var(--neon-green)', fontWeight: 'bold' }}>{leaderboardData[0].coins}</p>
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fbbf24' }}>1</span>
              </div>
            </motion.div>

            {/* 3rd Place */}
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%' }}>
              <img src={leaderboardData[2].avatar} alt="3rd Place" style={{ width: 64, height: 64, borderRadius: '50%', border: '3px solid #b45309', marginBottom: '1rem' }} />
              <div className="glass-panel" style={{ width: '100%', height: '100px', background: 'linear-gradient(to top, rgba(180, 83, 9, 0.1), transparent)', borderBottom: 'none', borderRadius: '16px 16px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h4 style={{ fontSize: '1rem' }}>{leaderboardData[2].name}</h4>
                <p style={{ color: 'var(--neon-green)', fontWeight: 'bold' }}>{leaderboardData[2].coins}</p>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#b45309' }}>3</span>
              </div>
            </motion.div>
          </div>

          {/* List View for others */}
          <div className="glass-panel" style={{ padding: '1rem', borderRadius: '16px' }}>
            {leaderboardData.map((user, index) => (
              <div key={user.rank} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '1rem', 
                borderBottom: index !== leaderboardData.length - 1 ? '1px solid var(--glass-border)' : 'none',
                background: user.rank === 4 ? 'rgba(255,255,255,0.02)' : 'transparent', // highlight user potentially
                borderRadius: '8px'
              }}>
                <div style={{ width: '40px', fontWeight: 'bold', color: 'var(--text-secondary)' }}>
                  #{user.rank}
                </div>
                <img src={user.avatar} alt={user.name} style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '1rem' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{user.name}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ color: 'var(--neon-green)', fontWeight: 'bold' }}>{user.coins}</span>
                  <div style={{ width: '24px', display: 'flex', justifyContent: 'center' }}>
                    {user.change === 'up' && <ChevronUp color="var(--emerald-400)" size={20} />}
                    {user.change === 'down' && <ChevronDown color="#ef4444" size={20} />}
                    {user.change === 'same' && <span style={{ color: 'var(--text-secondary)' }}>-</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Leaderboard;
