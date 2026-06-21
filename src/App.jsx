import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIDetection from './components/AIDetection';
import SmartCarpool from './components/SmartCarpool';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import Rewards from './components/Rewards';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <AIDetection />
        <SmartCarpool />
        <Dashboard />
        <Leaderboard />
        <Rewards />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
