import React, { useState } from 'react';

const MOCK = {
  total: 1284, resolved: 1047, escalated: 89, avgResponse: '1.4s',
  categories: [
    { label: 'Visa Status', count: 487, pct: 38, color: '#4285F4' },
    { label: 'Document Issue', count: 321, pct: 25, color: '#EA4335' },
    { label: 'Appointment', count: 257, pct: 20, color: '#34A853' },
    { label: 'Complaints', count: 128, pct: 10, color: '#FBBC05' },
    { label: 'General', count: 91, pct: 7, color: '#9334e6' },
  ],
  weekly: [
    { day: 'Mon', tickets: 210, resolved: 195 },
    { day: 'Tue', tickets: 185, resolved: 170 },
    { day: 'Wed', tickets: 220, resolved: 200 },
    { day: 'Thu', tickets: 198, resolved: 182 },
    { day: 'Fri', tickets: 245, resolved: 220 },
    { day: 'Sat', tickets: 142, resolved: 138 },
    { day: 'Sun', tickets: 84, resolved: 80 },
  ],
  rejections: [
    { reason: 'Expired document', count: 42, pct: 47 },
    { reason: 'Missing fields', count: 28, pct: 31 },
    { reason: 'Poor image quality', count: 12, pct: 13 },
    { reason: 'Wrong document type', count: 8, pct: 9 },
  ]
};

const maxTickets = Math.max(...MOCK.weekly.map(d => d.tickets));

export default function Dashboard() {
  const [period, setPeriod] = useState('This Week');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: 20, color: '#202124', fontWeight: 600 }}>📊 Operational Insights Dashboard</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Today', 'This Week', 'This Month'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '7px 16px', borderRadius: 20, border: `1px solid ${period === p ? '#1a73e8' : '#dadce0'}`,
              background: period === p ? '#e8f0fe' : '#fff', color: period === p ? '#1a73e8' : '#5f6368',
              cursor: 'pointer', fontSize: 13, fontWeight: period === p ? 500 : 400
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { label: 'Total Requests', value: MOCK.total.toLocaleString(), icon: '📨', color: '#4285F4', bg: '#e8f0fe', change: '+12% vs last week' },
          { label: 'Resolved by AI', value: MOCK.resolved.toLocaleString(), icon: '✅', color: '#34A853', bg: '#e6f4ea', change: '81.5% automation rate' },
          { label: 'Escalated', value: MOCK.escalated, icon: '🚨', color: '#EA4335', bg: '#fce8e6', change: '-8% improvement' },
          { label: 'Avg Response Time', value: MOCK.avgResponse, icon: '⚡', color: '#FBBC05', bg: '#fef3e2', change: 'vs 4.2 min manual' },
        ].map(k => (
          <div key={k.label} style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 12, color: '#5f6368', marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: '#202124' }}>{k.value}</div>
                <div style={{ fontSize: 11, color: k.color, marginTop: 4 }}>{k.change}</div>
              </div>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{k.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
        {/* Bar chart */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 600, color: '#202124' }}>📈 Weekly Ticket Volume</h3>
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 180 }}>
            {MOCK.weekly.map(d => (
              <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 150, gap: 2 }}>
                  <div style={{ width: '100%', background: '#4285F4', borderRadius: '4px 4px 0 0', height: `${(d.tickets / maxTickets) * 100}%`, minHeight: 4, transition: 'height 0.3s' }} title={`${d.tickets} tickets`} />
                </div>
                <div style={{ fontSize: 11, color: '#5f6368' }}>{d.day}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5f6368' }}>
              <div style={{ width: 12, height: 12, borderRadius: 2, background: '#4285F4' }} /> Total Tickets
            </div>
          </div>
        </div>

        {/* Category donut */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#202124' }}>🏷️ Query Categories</h3>
          {MOCK.categories.map(c => (
            <div key={c.label} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                <span style={{ color: '#3c4043' }}>{c.label}</span>
                <span style={{ fontWeight: 600, color: '#202124' }}>{c.count} <span style={{ color: '#9aa0a6', fontWeight: 400 }}>({c.pct}%)</span></span>
              </div>
              <div style={{ background: '#f0f0f0', borderRadius: 4, height: 8 }}>
                <div style={{ background: c.color, borderRadius: 4, height: 8, width: `${c.pct}%`, transition: 'width 0.4s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Doc rejection trends */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#202124' }}>📋 Document Rejection Trends</h3>
          {MOCK.rejections.map(r => (
            <div key={r.reason} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ background: '#fce8e6', color: '#ea4335', borderRadius: 8, padding: '4px 10px', fontSize: 12, fontWeight: 600, minWidth: 36, textAlign: 'center' }}>{r.pct}%</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: '#3c4043' }}>{r.reason}</div>
                <div style={{ background: '#f0f0f0', borderRadius: 4, height: 6, marginTop: 4 }}>
                  <div style={{ background: '#ea4335', borderRadius: 4, height: 6, width: `${r.pct}%` }} />
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#202124', minWidth: 28 }}>{r.count}</div>
            </div>
          ))}
        </div>

        {/* AI performance */}
        <div style={{ background: 'linear-gradient(135deg, #1a73e8, #0d47a1)', borderRadius: 16, padding: 24, color: '#fff' }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>🤖 AI Performance Metrics</h3>
          {[
            { label: 'Intent Classification Accuracy', value: '96.3%' },
            { label: 'Document Extraction Accuracy', value: '94.1%' },
            { label: 'First Contact Resolution', value: '81.5%' },
            { label: 'Customer Satisfaction Score', value: '4.7 / 5.0' },
            { label: 'Manual Work Reduced By', value: '78%' },
          ].map(m => (
            <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 13, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 10 }}>
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>{m.label}</span>
              <span style={{ fontWeight: 700, color: '#a8d5b5' }}>{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
