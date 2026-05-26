import React, { useState } from 'react';
import Chatbot from './components/Chatbot';
import Tickets from './components/Tickets';
import DocumentProcessor from './components/DocumentProcessor';
import Dashboard from './components/Dashboard';
import Architecture from './components/Architecture';

const NAV = [
  { id: 'chat', label: 'AI Chatbot', icon: '💬' },
  { id: 'tickets', label: 'Ticket Automation', icon: '🎫' },
  { id: 'docs', label: 'Document Processing', icon: '📄' },
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'arch', label: 'Architecture', icon: '🏗️' },
];

export default function App() {
  const [active, setActive] = useState('chat');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#f8faff', fontFamily: "'Roboto', sans-serif" }}>
      {/* Top bar – Google style */}
      <header style={{
        background: '#fff',
        borderBottom: '1px solid #e0e0e0',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 16 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 24 }}>
            <div style={{ display: 'flex', gap: 3 }}>
              {['#4285F4','#EA4335','#FBBC05','#34A853'].map((c,i) => (
                <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
              ))}
            </div>
            <span style={{ fontWeight: 700, fontSize: 18, color: '#202124', fontFamily: "'Google Sans', sans-serif" }}>
              VisaBot<span style={{ color: '#4285F4' }}>AI</span>
            </span>
          </div>

          {/* Nav – desktop */}
          <nav style={{ display: 'flex', gap: 4, flex: 1 }}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => setActive(n.id)} style={{
                padding: '8px 16px', borderRadius: 24, border: 'none', cursor: 'pointer',
                background: active === n.id ? '#e8f0fe' : 'transparent',
                color: active === n.id ? '#1a73e8' : '#5f6368',
                fontWeight: active === n.id ? 500 : 400,
                fontSize: 14, display: 'flex', alignItems: 'center', gap: 6,
                transition: 'all 0.15s'
              }}>
                <span>{n.icon}</span> {n.label}
              </button>
            ))}
          </nav>

          {/* Badge */}
          <div style={{
            background: 'linear-gradient(135deg, #4285F4, #34A853)',
            color: '#fff', borderRadius: 20, padding: '6px 16px',
            fontSize: 13, fontWeight: 500
          }}>
            AI Demo ✨
          </div>
        </div>
      </header>

      {/* Hero banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1a73e8 0%, #0d47a1 50%, #1565c0 100%)',
        color: '#fff', padding: '40px 24px', textAlign: 'center'
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🤖</div>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, fontFamily: "'Google Sans', sans-serif" }}>
            AI-Powered Contact Centre Automation
          </h1>
          <p style={{ margin: '12px 0 0', color: 'rgba(255,255,255,0.85)', fontSize: 16 }}>
            Automated visa enquiry handling · Ticket creation · Document processing · Real-time insights
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
            {['🎯 Reduces manual effort by 80%', '⚡ Sub-second response time', '🔒 Secure & scalable'].map((t,i) => (
              <span key={i} style={{
                background: 'rgba(255,255,255,0.15)', borderRadius: 20,
                padding: '6px 16px', fontSize: 13
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
        {active === 'chat' && <Chatbot />}
        {active === 'tickets' && <Tickets />}
        {active === 'docs' && <DocumentProcessor />}
        {active === 'dashboard' && <Dashboard />}
        {active === 'arch' && <Architecture />}
      </main>

      <footer style={{ textAlign: 'center', padding: 24, color: '#9aa0a6', fontSize: 13, borderTop: '1px solid #e0e0e0', marginTop: 32 }}>
        Built by <strong>ParvinAI Agency</strong> · AI Automation Specialist Assessment Demo · Powered by Claude AI
      </footer>
    </div>
  );
}
