import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Mic, MicOff, Volume2, VolumeX, Bot } from 'lucide-react';

const SUGGESTIONS = [
  "How do I earn Eco Coins?",
  "Calculate my carbon footprint",
  "Best route for cycling",
  "What is the most eco-friendly transport?"
];

const MOCK_RESPONSES = {
  "How do I earn Eco Coins?": "You can earn Eco Coins by using the Live AI Tracker! Walking gives you 10 coins/km, cycling gives 8, and taking public transit gives 5. Petrol cars give 0.",
  "Calculate my carbon footprint": "Your carbon footprint is calculated based on the distance you travel and the transport mode you select. You can see live stats in the AI Detection dashboard!",
  "Best route for cycling": "To find the best cycling route, go to our Smart Navigation section, select 'Bicycle', and enter your destination. We'll find safe paths for you!",
  "What is the most eco-friendly transport?": "Walking and cycling are the most eco-friendly (0 kg CO2/km). For longer distances, taking the Metro (0.041 kg/km) or an EV (0.053 kg/km) are great choices!",
  "default": "That's a great question about sustainable commuting! I'm still learning, but you can try using our Smart Navigation map to explore eco-friendly routes."
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your Eco-Path AI Assistant. How can I help you commute greener today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Voice State
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const messagesEndRef = useRef(null);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.continuous = false;
    recognition.lang = 'en-US';
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const speak = (text) => {
    if (!isVoiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responseText = MOCK_RESPONSES[text] || MOCK_RESPONSES["default"];
      const aiMsg = { id: Date.now() + 1, text: responseText, sender: 'ai' };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
      speak(responseText);
    }, 1500);
  };

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
      setIsListening(false);
    } else {
      recognition?.start();
      setIsListening(true);
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        // Auto-send after brief delay
        setTimeout(() => handleSend(transcript), 500);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--neon-green)',
          color: '#000',
          display: isOpen ? 'none' : 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0, 255, 136, 0.4)',
          zIndex: 9999,
          border: 'none',
          cursor: 'pointer'
        }}
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              width: '380px',
              height: '600px',
              maxHeight: '80vh',
              background: 'rgba(10, 20, 16, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 10000,
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '1.25rem',
              borderBottom: '1px solid var(--glass-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(to right, rgba(0,255,136,0.1), transparent)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'var(--neon-green)', padding: '0.5rem', borderRadius: '50%', color: '#000' }}>
                  <Bot size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Eco Assistant</h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--neon-green)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--neon-green)', display: 'inline-block' }}></span>
                    Online
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                  style={{ background: 'none', border: 'none', color: isVoiceEnabled ? 'var(--neon-green)' : 'var(--text-secondary)', cursor: 'pointer' }}
                >
                  {isVoiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              {messages.map(msg => (
                <div key={msg.id} style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%'
                }}>
                  <div style={{
                    background: msg.sender === 'user' ? 'var(--neon-green)' : 'rgba(255,255,255,0.05)',
                    color: msg.sender === 'user' ? '#000' : 'var(--text-primary)',
                    padding: '0.75rem 1rem',
                    borderRadius: '16px',
                    borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                    borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '16px',
                    fontSize: '0.9rem',
                    lineHeight: 1.5
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1rem', borderRadius: '16px', borderBottomLeftRadius: '4px' }}>
                  <motion.div style={{ display: 'flex', gap: '4px' }}>
                    {[0, 1, 2].map(i => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
                        style={{ width: 6, height: 6, background: 'var(--neon-green)', borderRadius: '50%', display: 'inline-block' }}
                      />
                    ))}
                  </motion.div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Smart Suggestions */}
            <div style={{ padding: '0 1.25rem', display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
              {SUGGESTIONS.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  style={{
                    whiteSpace: 'nowrap',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.color = 'var(--neon-green)'}
                  onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div style={{ padding: '1.25rem', borderTop: '1px solid var(--glass-border)' }}>
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
              >
                <div style={{ 
                  flex: 1, 
                  background: 'rgba(0,0,0,0.2)', 
                  border: '1px solid var(--glass-border)', 
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.25rem 0.5rem'
                }}>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about sustainable travel..."
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      color: 'white',
                      padding: '0.5rem',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                  />
                  {recognition && (
                    <button
                      type="button"
                      onClick={toggleListening}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: isListening ? '#ef4444' : 'var(--text-secondary)',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={!input.trim()}
                  style={{
                    background: input.trim() ? 'var(--neon-green)' : 'rgba(255,255,255,0.1)',
                    color: input.trim() ? '#000' : 'var(--text-secondary)',
                    border: 'none',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: input.trim() ? 'pointer' : 'default',
                    transition: 'all 0.2s'
                  }}
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
