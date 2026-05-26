import React, { useState } from 'react';
import { ApiKeyProvider, useApiKey } from './ApiKeyContext';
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

function ApiKeyBanner() {
  const { apiKey, setApiKey } = useApiKey();
  const [input, setInput] = useState('');
  const [show, setShow] = useState(false);

  if (apiKey) return (
    <div style={{ background: '#e6f4ea', borderBottom: '1px solid #a8d5b5', padding: '8px 24px', display: 'flex', alignItems: 'center', gap: 12, fontSize: 13 }}>
      <span style={{ color: '#34a853' }}>✅ API Key configured — AI features active</span>
      <button onClick={() => { setApiKey(''); setInput(''); }} style={{ background: 'none', border: 'none', color: '#ea4335', cursor: 'pointer', fontSize: 12 }}>Remove</button>
    </div>
  );

  return (
    <div style={{ background: '#fef3e2', borderBottom: '1px solid #f5d79e', padding: '10px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13, color: '#b45309', fontWeight: 500 }}>⚠️ Enter your Anthropic API key to activate the AI chatbot and document extraction:</span>
        <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: 300 }}>
          <input
            type={show ? 'text' : 'password'}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="sk-ant-api03-..."
            style={{ flex: 1, border: '1px solid #f5d79e', borderRadius: 8, padding: '7px 12px', fontSize: 13, fontFamily: 'monospace', outline: 'none' }}
          />
          <button onClick={() => setShow(s => !s)} style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: 8, padding: '7px 12px', cursor: 'pointer', fontSize: 12 }}>
            {show ? '🙈 Hide' : '👁️ Show'}
          </button>
          <button onClick={() => input.trim() && setApiKey(input.trim())} style={{
            background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 8,
            padding: '7px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 500
          }}>Save Key</button>
        </div>
        <a href="https://console.anthropic.com/keys" target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#1a73e8' }}>Get API key →</a>
      </div>
    </div>
  );
}

function AppInner() {
  const [active, setActive] = useState('chat');

  return (
    <div style={{ minHeight: '100vh', background: '#f8faff', fontFamily: "'Roboto', sans-serif" }}>
      {/* Top bar */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 16 }}>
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
          <nav style={{ display: 'flex', gap: 4, flex: 1 }}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => setActive(n.id)} style={{
                padding: '8px 16px', borderRadius: 24, border: 'none', cursor: 'pointer',
                background: active === n.id ? '#e8f0fe' : 'transparent',
                color: active === n.id ? '#1a73e8' : '#5f6368',
                fontWeight: active === n.id ? 500 : 400, fontSize: 14,
                display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.15s'
              }}>
                <span>{n.icon}</span> {n.label}
              </button>
            ))}
          </nav>
          <div style={{ background: 'linear-gradient(135deg, #4285F4, #34A853)', color: '#fff', borderRadius: 20, padding: '6px 16px', fontSize: 13, fontWeight: 500 }}>
            AI Demo ✨
          </div>
        </div>
      </header>

      <ApiKeyBanner />

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #1a73e8 0%, #0d47a1 50%, #1565c0 100%)', color: '#fff', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🤖</div>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, fontFamily: "'Google Sans', sans-serif" }}>
            AI-Powered Contact Centre Automation
          </h1>
          <p style={{ margin: '12px 0 0', color: 'rgba(255,255,255,0.85)', fontSize: 16 }}>
            Automated visa enquiry handling · Ticket creation · Document processing · Real-time insights
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
            {['🎯 Reduces manual effort by 80%','⚡ Sub-second response time','🔒 Secure & scalable'].map((t,i) => (
              <span key={i} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 20, padding: '6px 16px', fontSize: 13 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
        {active === 'chat' && <Chatbot />}
        {active === 'tickets' && <Tickets />}
        {active === 'docs' && <DocumentProcessor />}
        {active === 'dashboard' && <Dashboard />}
        {active === 'arch' && <Architecture />}
      </main>

      <footer style={{ textAlign: 'center', padding: 24, color: '#9aa0a6', fontSize: 13, borderTop: '1px solid #e0e0e0', marginTop: 32 }}>
        Built by <strong>ParvinAI Agency</strong> · AI Automation Specialist Assessment · Powered by Claude AI
      </footer>
    </div>
  );
}

export default function App() {
  return <ApiKeyProvider><AppInner /></ApiKeyProvider>;
}
