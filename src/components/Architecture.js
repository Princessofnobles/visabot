import React, { useState } from 'react';

const layers = [
  {
    title: '🌐 Customer Touchpoints',
    color: '#4285F4', bg: '#e8f0fe',
    items: ['Chat Widget', 'Email Gateway', 'WhatsApp API', 'Mobile App'],
    desc: 'Multi-channel customer entry points with unified API gateway'
  },
  {
    title: '🤖 AI Intelligence Layer',
    color: '#9334e6', bg: '#f3e8ff',
    items: ['Claude AI (NLU)', 'Intent Classifier', 'Document Vision OCR', 'Sentiment Analysis'],
    desc: 'Powered by Anthropic Claude for natural language understanding and document processing'
  },
  {
    title: '⚙️ Automation Engine',
    color: '#34A853', bg: '#e6f4ea',
    items: ['Ticket Engine', 'Workflow Orchestrator', 'Escalation Rules', 'Auto-Response Engine'],
    desc: 'No-code workflow automation with conditional logic and SLA management'
  },
  {
    title: '🔗 System Integrations',
    color: '#FBBC05', bg: '#fef3e2',
    items: ['CRM (Salesforce/HubSpot)', 'Email (SendGrid)', 'Slack/Teams Alerts', 'REST APIs'],
    desc: 'Seamless bi-directional integrations with existing enterprise systems'
  },
  {
    title: '🗄️ Data & Analytics Layer',
    color: '#EA4335', bg: '#fce8e6',
    items: ['PostgreSQL DB', 'Redis Cache', 'Analytics Engine', 'Audit Logs'],
    desc: 'Scalable data architecture with real-time analytics and compliance logging'
  },
];

const techStack = [
  { cat: 'Frontend', items: ['React.js', 'Tailwind CSS', 'WebSockets'] },
  { cat: 'Backend', items: ['FastAPI (Python)', 'Node.js', 'GraphQL'] },
  { cat: 'AI/ML', items: ['Claude API', 'LangChain', 'Document AI'] },
  { cat: 'Infrastructure', items: ['AWS / GCP', 'Docker + K8s', 'Redis', 'PostgreSQL'] },
  { cat: 'Security', items: ['JWT Auth', 'AES-256 Encrypt', 'RBAC', 'SOC2 Ready'] },
];

export default function Architecture() {
  const [active, setActive] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 22, color: '#202124', fontWeight: 700 }}>🏗️ System Architecture & Scalability</h2>
        <p style={{ color: '#5f6368', margin: 0, fontSize: 14 }}>Click any layer to learn more · Built for 10,000+ concurrent sessions</p>
      </div>

      {/* Architecture layers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {layers.map((l, i) => (
          <div key={i}>
            <div onClick={() => setActive(active === i ? null : i)} style={{
              background: active === i ? l.bg : '#fff',
              border: `2px solid ${active === i ? l.color : '#e0e0e0'}`,
              borderRadius: 14, padding: '16px 24px', cursor: 'pointer',
              transition: 'all 0.2s', boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: active === i ? l.color : '#202124' }}>{l.title}</h3>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {l.items.map(it => (
                      <span key={it} style={{
                        background: active === i ? l.color : '#f0f0f0', color: active === i ? '#fff' : '#5f6368',
                        borderRadius: 20, padding: '3px 12px', fontSize: 12, fontWeight: 500, transition: 'all 0.2s'
                      }}>{it}</span>
                    ))}
                  </div>
                </div>
                <span style={{ color: l.color, fontSize: 18 }}>{active === i ? '▲' : '▼'}</span>
              </div>
            </div>
            {active === i && (
              <div style={{ background: l.bg, borderRadius: '0 0 14px 14px', padding: '14px 24px', border: `2px solid ${l.color}`, borderTop: 'none', marginTop: -8 }}>
                <p style={{ margin: 0, color: '#3c4043', fontSize: 14 }}>{l.desc}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Arrow */}
      <div style={{ textAlign: 'center', color: '#9aa0a6', fontSize: 13 }}>
        ↕ All layers communicate via secure REST/gRPC APIs with end-to-end encryption
      </div>

      {/* Tech stack + scalability */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#202124' }}>🛠️ Technology Stack</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {techStack.map(t => (
              <div key={t.cat} style={{ background: '#f8f9fa', borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#1a73e8', marginBottom: 8 }}>{t.cat}</div>
                {t.items.map(it => (
                  <div key={it} style={{ fontSize: 12, color: '#3c4043', marginBottom: 4 }}>• {it}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'linear-gradient(135deg, #202124, #3c4043)', borderRadius: 16, padding: 24, color: '#fff' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600 }}>📈 Scalability Design</h3>
          {[
            { icon: '⚡', label: 'Horizontal Scaling', detail: 'Auto-scale with Kubernetes pods' },
            { icon: '🔒', label: 'Security', detail: 'AES-256, RBAC, SOC2 compliant' },
            { icon: '🌍', label: 'Multi-region', detail: 'AWS/GCP with CDN distribution' },
            { icon: '📦', label: 'Microservices', detail: 'Independently deployable modules' },
            { icon: '🔄', label: 'CI/CD Pipeline', detail: 'GitHub Actions + Docker registry' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{s.label}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future roadmap */}
      <div style={{ background: 'linear-gradient(135deg, #e8f0fe, #f3e8ff)', borderRadius: 16, padding: 24, border: '1px solid #c5d8ff' }}>
        <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#202124' }}>🚀 Future AI Enhancements</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { icon: '🗣️', title: 'Voice AI', desc: 'IVR integration with speech-to-text' },
            { icon: '🌐', title: 'Multilingual', desc: 'Arabic, Hindi, Urdu support' },
            { icon: '📱', title: 'Predictive AI', desc: 'Anticipate issues before they arise' },
            { icon: '🔮', title: 'AI Analytics', desc: 'Predictive demand forecasting' },
          ].map(f => (
            <div key={f.title} style={{ background: 'rgba(255,255,255,0.7)', borderRadius: 12, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#202124', marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: '#5f6368' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
