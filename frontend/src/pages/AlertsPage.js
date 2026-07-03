import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MOCK_ALERTS = [
  { id:1, type:'security', severity:'high', title:'Suspicious Passenger Flagged', message:'Passenger Mohammed Ali (PK567890) flagged for additional screening at Gate G1. AI risk score: 94/100.', is_read:0, created_at:'2025-01-15 15:30:00' },
  { id:2, type:'flight', severity:'warning', title:'Flight Delay — 6E-202', message:'IndiGo flight 6E-202 to Chennai delayed by 45 minutes due to technical issues. New departure: 08:15.', is_read:0, created_at:'2025-01-15 13:10:00' },
  { id:3, type:'baggage', severity:'warning', title:'Baggage Security Hold', message:'BAG-006 (Mohammed Ali) held at security for manual inspection. Flight EK-606 boarding in 40 min.', is_read:0, created_at:'2025-01-15 12:55:00' },
  { id:4, type:'system', severity:'critical', title:'Gate Change Alert', message:'British Airways BA-707 departure gate changed from F2 to F5. All passengers and staff notified.', is_read:0, created_at:'2025-01-15 12:00:00' },
  { id:5, type:'flight', severity:'info', title:'New Flight Added — QR-808', message:'Qatar Airways QR-808 from Doha has been added to the schedule. Gate G1, Terminal T2, 15:45 departure.', is_read:1, created_at:'2025-01-15 10:30:00' },
  { id:6, type:'system', severity:'info', title:'Security System Update', message:'AI facial recognition system updated to v3.2. Accuracy improved by 12%. All checkpoints operational.', is_read:1, created_at:'2025-01-15 08:00:00' },
  { id:7, type:'baggage', severity:'info', title:'Baggage Belt 3 Offline', message:'Baggage belt 3 taken offline for scheduled maintenance. Traffic redirected to Belt 2. ETA: 2 hours.', is_read:1, created_at:'2025-01-14 22:15:00' },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    axios.get('http://localhost:5000/api/alerts').then(r => setAlerts(r.data)).catch(() => {});
  }, []);

  const markRead = async (id) => {
    try { await axios.post(`http://localhost:5000/api/alerts/${id}/read`); } catch {}
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, is_read: 1 } : a));
  };

  const markAllRead = async () => {
    try { await axios.post('http://localhost:5000/api/alerts/mark-all-read'); } catch {}
    setAlerts(prev => prev.map(a => ({ ...a, is_read: 1 })));
  };

  const getSev = (s) => {
    if (s === 'critical' || s === 'high') return { color:'#ff2d55', bg:'rgba(255,45,85,0.12)', border:'rgba(255,45,85,0.3)', icon:'🚨', label:'CRITICAL' };
    if (s === 'warning') return { color:'#ffd700', bg:'rgba(255,215,0,0.12)', border:'rgba(255,215,0,0.3)', icon:'⚠️', label:'WARNING' };
    return { color:'#00d4ff', bg:'rgba(0,212,255,0.12)', border:'rgba(0,212,255,0.3)', icon:'ℹ️', label:'INFO' };
  };

  const getType = (t) => {
    const types = { security:'🛡️', flight:'✈️', baggage:'🧳', system:'⚙️' };
    return types[t] || '📋';
  };

  const filtered = alerts.filter(a => {
    if (filter === 'Unread') return !a.is_read;
    if (filter === 'Critical') return a.severity === 'critical' || a.severity === 'high';
    if (filter === 'Warning') return a.severity === 'warning';
    return true;
  });

  const unread = alerts.filter(a => !a.is_read).length;

  return (
    <div style={{ padding:'2rem', fontFamily:'Rajdhani, sans-serif' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
      `}</style>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem', animation:'fadeUp 0.5s ease' }}>
        <div>
          <h1 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>Alerts & Notifications</h1>
          <p style={{ color:'#8899b4', fontSize:'0.85rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Real-time alert center — {unread} unread notifications</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} style={{ background:'rgba(0,212,255,0.1)', border:'1px solid rgba(0,212,255,0.3)', color:'#00d4ff', padding:'0.6rem 1.5rem', borderRadius:8, fontFamily:'Rajdhani, sans-serif', fontSize:'0.85rem', fontWeight:700, letterSpacing:'1px', cursor:'pointer', transition:'all 0.2s' }}>
            ✓ MARK ALL READ
          </button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:'1rem', marginBottom:'2rem' }}>
        {[
          { label:'Total Alerts', value:alerts.length, color:'#e8f0fe', icon:'📋' },
          { label:'Unread', value:unread, color:'#ff2d55', icon:'🔔' },
          { label:'Critical', value:alerts.filter(a => a.severity==='critical'||a.severity==='high').length, color:'#ff6b35', icon:'🚨' },
          { label:'Warnings', value:alerts.filter(a => a.severity==='warning').length, color:'#ffd700', icon:'⚠️' },
          { label:'Info', value:alerts.filter(a => a.severity==='info').length, color:'#00d4ff', icon:'ℹ️' },
        ].map((s, i) => (
          <div key={s.label} style={{ background:'#0f1a2e', border:`1px solid ${s.color}25`, borderRadius:12, padding:'1.1rem', animation:`fadeUp 0.4s ease ${i*0.07}s both` }}>
            <div style={{ fontSize:'1.3rem', marginBottom:'0.3rem' }}>{s.icon}</div>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.5rem', fontWeight:700, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:'0.7rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:'0.75rem', marginBottom:'1.5rem' }}>
        {['All', 'Unread', 'Critical', 'Warning'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background:filter===f ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.03)',
            border:`1px solid ${filter===f ? 'rgba(0,212,255,0.5)' : 'rgba(255,255,255,0.08)'}`,
            color:filter===f ? '#00d4ff' : '#8899b4',
            padding:'0.5rem 1.2rem', borderRadius:20, fontFamily:'Rajdhani, sans-serif',
            fontWeight:700, fontSize:'0.85rem', cursor:'pointer', transition:'all 0.2s'
          }}>{f}</button>
        ))}
      </div>

      {/* Alerts List */}
      <div style={{ display:'flex', flexDirection:'column', gap:'0.85rem' }}>
        {filtered.map((alert, i) => {
          const sev = getSev(alert.severity);
          return (
            <div key={alert.id} style={{
              background: alert.is_read ? 'rgba(255,255,255,0.02)' : '#0f1a2e',
              border: `1px solid ${alert.is_read ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.09)'}`,
              borderLeft: `4px solid ${alert.is_read ? sev.color + '60' : sev.color}`,
              borderRadius:12, padding:'1.2rem 1.5rem',
              opacity: alert.is_read ? 0.65 : 1,
              animation:`slideIn 0.4s ease ${i*0.06}s both`,
              transition:'all 0.2s ease', position:'relative', overflow:'hidden'
            }}>
              {!alert.is_read && (
                <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, ${sev.color}60, transparent)` }} />
              )}

              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.5rem', flexWrap:'wrap' }}>
                    <span style={{ fontSize:'1.1rem' }}>{getType(alert.type)}</span>
                    <span style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'0.5px' }}>{alert.title}</span>
                    <span style={{ background:sev.bg, color:sev.color, border:`1px solid ${sev.border}`, borderRadius:20, padding:'0.15rem 0.6rem', fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.5px' }}>{sev.label}</span>
                    <span style={{ background:'rgba(255,255,255,0.05)', color:'#8899b4', borderRadius:20, padding:'0.15rem 0.6rem', fontSize:'0.65rem', fontWeight:600, textTransform:'uppercase' }}>{alert.type}</span>
                    {!alert.is_read && (
                      <span style={{ width:8, height:8, borderRadius:'50%', background:sev.color, display:'inline-block', boxShadow:`0 0 8px ${sev.color}`, animation:'pulse 1.5s infinite' }} />
                    )}
                  </div>
                  <p style={{ color:'#8899b4', fontSize:'0.88rem', lineHeight:1.7, margin:'0 0 0.85rem', fontFamily:'Inter, sans-serif' }}>{alert.message}</p>
                  <div style={{ fontSize:'0.72rem', color:'#4a5568', letterSpacing:'0.5px' }}>
                    🕐 {alert.created_at?.replace('T', ' ').slice(0, 16) || 'Just now'}
                  </div>
                </div>

                <div style={{ marginLeft:'1.5rem', flexShrink:0 }}>
                  {!alert.is_read && (
                    <button onClick={() => markRead(alert.id)} style={{ background:'rgba(0,212,255,0.08)', border:'1px solid rgba(0,212,255,0.25)', color:'#00d4ff', borderRadius:8, padding:'0.45rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.8rem', fontWeight:700, letterSpacing:'0.5px', cursor:'pointer', transition:'all 0.2s', display:'block', marginBottom:'0.5rem', whiteSpace:'nowrap' }}>
                      ✓ Mark Read
                    </button>
                  )}
                  {(alert.severity === 'critical' || alert.severity === 'high') && !alert.is_read && (
                    <button style={{ background:'rgba(255,45,85,0.1)', border:'1px solid rgba(255,45,85,0.3)', color:'#ff2d55', borderRadius:8, padding:'0.45rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.8rem', fontWeight:700, letterSpacing:'0.5px', cursor:'pointer', whiteSpace:'nowrap' }}>
                      🚨 Respond
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign:'center', padding:'4rem', color:'#4a5568' }}>
          <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>✅</div>
          <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.9rem', letterSpacing:'2px' }}>NO ALERTS IN THIS CATEGORY</div>
        </div>
      )}
    </div>
  );
}
