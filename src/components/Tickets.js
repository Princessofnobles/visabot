import React, { useState } from 'react';

const DEPARTMENTS = { 'Visa Status': 'Visa Processing Team', 'Document Issue': 'Document Verification', 'Appointment': 'Scheduling Team', 'Complaint': 'Customer Relations', 'General': 'Support Desk' };
const PRIORITIES = { 'Complaint': { label: 'HIGH', color: '#ea4335', bg: '#fce8e6' }, 'Document Issue': { label: 'MEDIUM', color: '#f29900', bg: '#fef3e2' }, 'Visa Status': { label: 'LOW', color: '#34a853', bg: '#e6f4ea' }, 'Appointment': { label: 'MEDIUM', color: '#f29900', bg: '#fef3e2' }, 'General': { label: 'LOW', color: '#34a853', bg: '#e6f4ea' } };

const initialTickets = [
  { id: 'TKT-1001', name: 'Ahmed Al Mansouri', type: 'Visa Status', status: 'In Progress', priority: 'LOW', dept: 'Visa Processing Team', time: '10:32 AM', email: 'ahmed@email.com' },
  { id: 'TKT-1002', name: 'Priya Sharma', type: 'Document Issue', status: 'Open', priority: 'MEDIUM', dept: 'Document Verification', time: '10:45 AM', email: 'priya@email.com' },
  { id: 'TKT-1003', name: 'Mohammed Hassan', type: 'Complaint', status: 'Escalated', priority: 'HIGH', dept: 'Customer Relations', time: '11:02 AM', email: 'mhassan@email.com' },
];

const statusColor = { 'Open': { c: '#1a73e8', bg: '#e8f0fe' }, 'In Progress': { c: '#f29900', bg: '#fef3e2' }, 'Escalated': { c: '#ea4335', bg: '#fce8e6' }, 'Resolved': { c: '#34a853', bg: '#e6f4ea' } };

export default function Tickets() {
  const [tickets, setTickets] = useState(initialTickets);
  const [form, setForm] = useState({ name: '', email: '', type: 'Visa Status', message: '' });
  const [created, setCreated] = useState(null);
  const [loading, setLoading] = useState(false);

  const createTicket = async () => {
    if (!form.name || !form.message) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const p = PRIORITIES[form.type];
    const newTicket = {
      id: `TKT-${1004 + tickets.length}`,
      name: form.name, email: form.email, type: form.type,
      status: form.type === 'Complaint' ? 'Escalated' : 'Open',
      priority: p.label, dept: DEPARTMENTS[form.type],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setTickets(prev => [newTicket, ...prev]);
    setCreated(newTicket);
    setForm({ name: '', email: '', type: 'Visa Status', message: '' });
    setLoading(false);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 24 }}>
      {/* Create ticket form */}
      <div>
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ background: '#34a853', padding: '16px 20px' }}>
            <h2 style={{ margin: 0, color: '#fff', fontSize: 16, fontWeight: 600 }}>🎫 Auto Ticket Creation</h2>
            <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>AI categorises priority & assigns team</p>
          </div>
          <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[{ label: 'Customer Name *', key: 'name', placeholder: 'Full name', type: 'text' },
              { label: 'Email Address', key: 'email', placeholder: 'email@example.com', type: 'email' }].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 13, fontWeight: 500, color: '#3c4043', display: 'block', marginBottom: 6 }}>{f.label}</label>
                <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  style={{ width: '100%', border: '1px solid #dadce0', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: '#3c4043', display: 'block', marginBottom: 6 }}>Enquiry Type</label>
              <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                style={{ width: '100%', border: '1px solid #dadce0', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', fontFamily: 'inherit', background: '#fff' }}>
                {Object.keys(DEPARTMENTS).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: '#3c4043', display: 'block', marginBottom: 6 }}>Message *</label>
              <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                placeholder="Describe the issue..."
                style={{ width: '100%', border: '1px solid #dadce0', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'vertical', minHeight: 80, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            </div>

            {/* AI Preview */}
            <div style={{ background: '#f8f9fa', borderRadius: 10, padding: 14, border: '1px solid #e0e0e0' }}>
              <div style={{ fontSize: 12, color: '#5f6368', marginBottom: 8, fontWeight: 500 }}>🤖 AI Auto-Assignment Preview</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ background: PRIORITIES[form.type].bg, color: PRIORITIES[form.type].color, borderRadius: 12, padding: '3px 10px', fontSize: 12, fontWeight: 600 }}>
                  {PRIORITIES[form.type].label} Priority
                </span>
                <span style={{ background: '#e8f0fe', color: '#1a73e8', borderRadius: 12, padding: '3px 10px', fontSize: 12 }}>
                  → {DEPARTMENTS[form.type]}
                </span>
              </div>
            </div>

            <button onClick={createTicket} disabled={loading || !form.name || !form.message} style={{
              background: loading ? '#ccc' : '#34a853', color: '#fff', border: 'none', borderRadius: 10,
              padding: '12px', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s'
            }}>
              {loading ? '⏳ Creating ticket...' : '✅ Create Ticket Automatically'}
            </button>

            {created && (
              <div style={{ background: '#e6f4ea', borderRadius: 10, padding: 14, border: '1px solid #a8d5b5' }}>
                <div style={{ color: '#34a853', fontWeight: 600, fontSize: 14 }}>✅ Ticket {created.id} Created!</div>
                <div style={{ fontSize: 12, color: '#5f6368', marginTop: 4 }}>Auto-assigned to {created.dept} · Acknowledgement email sent to {form.email || 'customer'}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tickets list */}
      <div>
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#202124' }}>📋 Active Tickets</h2>
            <span style={{ background: '#e8f0fe', color: '#1a73e8', borderRadius: 12, padding: '4px 12px', fontSize: 13, fontWeight: 500 }}>{tickets.length} total</span>
          </div>
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 480, overflowY: 'auto' }}>
            {tickets.map(t => {
              const sc = statusColor[t.status] || statusColor['Open'];
              const pc = PRIORITIES[t.type] || PRIORITIES['General'];
              return (
                <div key={t.id} style={{ background: '#f8f9fa', borderRadius: 12, padding: 16, border: '1px solid #e0e0e0', transition: 'all 0.2s' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: '#202124' }}>{t.name}</div>
                      <div style={{ fontSize: 12, color: '#5f6368' }}>{t.id} · {t.time}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <span style={{ background: pc.bg, color: pc.color, borderRadius: 10, padding: '3px 8px', fontSize: 11, fontWeight: 700 }}>{t.priority}</span>
                      <span style={{ background: sc.bg, color: sc.c, borderRadius: 10, padding: '3px 8px', fontSize: 11, fontWeight: 600 }}>{t.status}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#5f6368' }}>
                    <span>🏷️ {t.type}</span>
                    <span>👥 {t.dept}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
