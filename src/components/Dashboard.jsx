import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Award, Zap, Activity } from 'lucide-react';

const weeklyData = [
  { name: 'Mon', co2Saved: 2.4, coins: 45 },
  { name: 'Tue', co2Saved: 1.8, coins: 30 },
  { name: 'Wed', co2Saved: 3.2, coins: 65 },
  { name: 'Thu', co2Saved: 0.5, coins: 10 },
  { name: 'Fri', co2Saved: 2.9, coins: 55 },
  { name: 'Sat', co2Saved: 4.1, coins: 80 },
  { name: 'Sun', co2Saved: 3.5, coins: 70 },
];

const Dashboard = () => {
  return (
    <section id="dashboard" style={{ padding: 'var(--spacing-xl) 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">
          Your <span className="text-gradient">Eco Dashboard</span>
        </h2>

        {/* Top Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
              <TrendingUp color="var(--emerald-400)" size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Distance</p>
              <h3 style={{ fontSize: '1.5rem' }}>124.5 km</h3>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px' }}>
              <Activity color="#3b82f6" size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>CO₂ Saved</p>
              <h3 style={{ fontSize: '1.5rem' }}>18.4 kg</h3>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(0, 255, 136, 0.1)', borderRadius: '12px' }}>
              <Zap color="var(--neon-green)" size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Green Coins</p>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--neon-green)' }}>1,250</h3>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px' }}>
              <Award color="#f59e0b" size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Sustainability Score</p>
              <h3 style={{ fontSize: '1.5rem', color: '#f59e0b' }}>94/100</h3>
            </div>
          </div>
        </div>

        {/* Charts & Suggestions Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          
          {/* Main Chart */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>Weekly CO₂ Savings (kg)</h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorSaved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--emerald-500)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--emerald-500)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--neon-green)' }}
                  />
                  <Area type="monotone" dataKey="co2Saved" stroke="var(--emerald-400)" strokeWidth={3} fillOpacity={1} fill="url(#colorSaved)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Coins Bar Chart */}
            <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>Green Coins Earned</h3>
              <div style={{ height: '150px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <Tooltip 
                      cursor={{fill: 'rgba(255,255,255,0.05)'}}
                      contentStyle={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="coins" fill="var(--neon-green)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="glass-panel" style={{ padding: '1.5rem', flex: 1, background: 'linear-gradient(to right, rgba(16, 185, 129, 0.05), transparent)' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={18} color="var(--emerald-400)" /> AI Eco Suggestions
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', fontSize: '0.875rem', borderLeft: '3px solid var(--emerald-500)' }}>
                  “Using public transport twice a week can reduce your emissions significantly.”
                </li>
                <li style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', fontSize: '0.875rem', borderLeft: '3px solid var(--neon-green)' }}>
                  “Cycling short distances improves your sustainability score.”
                </li>
                <li style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', fontSize: '0.875rem', borderLeft: '3px solid #3b82f6' }}>
                  “Metro travel is one of the most carbon-efficient commuting methods.”
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
