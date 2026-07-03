import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MOCK_EVENTS = [
  { id:1, checkpoint:'Gate A1', event_type:'Routine Screening', passenger_name:'Rahul Sharma', details:'Standard check completed — cleared', severity:'low', resolved:1, created_at:'2025-01-15 05:55' },
  { id:2, checkpoint:'Gate G1', event_type:'Enhanced Screening', passenger_name:'Mohammed Ali', details:'Passenger flagged by AI risk system. Passport PK567890 requires secondary screening.', severity:'high', resolved:0, created_at:'2025-01-15 15:30' },
  { id:3, checkpoint:'Checkpoint 3', event_type:'Baggage Alarm', passenger_name:null, details:'Metallic object detected in hand luggage. Manual inspection resolved — item was laptop.', severity:'medium', resolved:1, created_at:'2025-01-15 09:15' },
  { id:4, checkpoint:'Terminal 2 Entrance', event_type:'Unauthorized Access Attempt', passenger_name:null, details:'Unidentified individual attempted to access staff-only area. Security responding.', severity:'high', resolved:0, created_at:'2025-01-15 11:40' },
  { id:5, checkpoint:'Gate E1', event_type:'Document Verification', passenger_name:'Sarah Johnson', details:'Passport verification completed successfully. Cleared for boarding.', severity:'low', resolved:1, created_at:'2025-01-15 13:20' },
];

const CHECKPOINTS = [
  { name:'Checkpoint 1 — Terminal T1', status:'Clear', incidents:0 },
  { name:'Checkpoint 2 — Terminal T2', status:'Alert', incidents:1 },
  { name:'Checkpoint 3 — Terminal T3', status:'Clear', incidents:0 },
  { name:'Gate Area — A/B', status:'Clear', incidents:0 },
  { name:'Gate Area — E/F/G', status:'Active', incidents:2 },
  { name:'International Arrivals', status:'Clear', incidents:0 },
];

export default function SecurityMonitoring() {
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    axios.get('http://localhost:5000/api/security').then(r => setEvents(r.data)).catch(() => {});
  }, []);

  const resolve = async (id) => {
    try { await axios.post(`http://localhost:5000/api/security/${id}/resolve`); } catch {}
    setEvents(prev => prev.map(e => e.id === id ? { ...e, resolved: 1 } : e));
  };

  const getSeverity = (s) => {
    if (s === 'high') return { color:'#ff2d55', bg:'rgba(255,45,85,0.12)', border:'rgba(255,45,85,0.3)', label:'HIGH' };
    if (s === 'medium') return { color:'#ffd700', bg:'rgba(255,215,0,0.12)', border:'rgba(255,215,0,0.3)', label:'MEDIUM' };
    return { color:'#00e676', bg:'rgba(0,230,118,0.12)', border:'rgba(0,230,118,0.3)', label:'LOW' };
  };

  const getCheckStatus = (s) => {
    if (s === 'Alert') return { color:'#ff2d55', pulse:true };
    if (s === 'Active') return { color:'#ffd700', pulse:true };
    return { color:'#00e676', pulse:false };
  };

  const filtered = events.filter(e => {
    if (filter === 'Open') return !e.resolved;
    if (filter === 'Resolved') return e.resolved;
    if (filter === 'High') return e.severity === 'high';
    return true;
  });

  const counts = { All: events.length, Open: events.filter(e => !e.resolved).length, Resolved: events.filter(e => e.resolved).length, High: events.filter(e => e.severity==='high').length };

  return (
    <div style={{ padding:'2rem', fontFamily:'Rajdhani, sans-serif' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(1.2)} }
        @keyframes scanH { 0%{left:0} 100%{left:100%} }
      `}</style>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem', animation:'fadeUp 0.5s ease' }}>
        <div>
          <h1 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>Security Intelligence</h1>
          <p style={{ color:'#8899b4', fontSize:'0.85rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Real-time threat monitoring across all checkpoints</p>
        </div>
        <div style={{ display:'flex', gap:'1rem' }}>
          {[
            { label:'Open Events', value:counts.Open, color:'#ff2d55' },
            { label:'High Severity', value:counts.High, color:'#ff6b35' },
            { label:'Resolved', value:counts.Resolved, color:'#00e676' },
          ].map(s => (
            <div key={s.label} style={{ background:'rgba(255,255,255,0.03)', border:`1px solid ${s.color}30`, borderRadius:10, padding:'0.6rem 1.1rem', textAlign:'center' }}>
              <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:'0.67rem', color:'#8899b4', letterSpacing:'1px', textTransform:'uppercase' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Checkpoint Status Grid */}
      <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'1.5rem', marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.8rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', marginBottom:'1.2rem' }}>CHECKPOINT STATUS MAP</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'1rem' }}>
          {CHECKPOINTS.map(cp => {
            const st = getCheckStatus(cp.status);
            return (
              <div key={cp.name} style={{ background:'rgba(255,255,255,0.03)', border:`1px solid ${st.color}25`, borderRadius:10, padding:'1rem', position:'relative', overflow:'hidden' }}>
                {cp.status !== 'Clear' && (
                  <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:st.color, opacity:0.7 }} />
                )}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.6rem' }}>
                  <div style={{ fontSize:'0.8rem', color:'#e8f0fe', fontWeight:600, lineHeight:1.3 }}>{cp.name}</div>
                  <div style={{ display:'flex', alignItems:'center', gap:'0.3rem', flexShrink:0, marginLeft:'0.5rem' }}>
                    <span style={{ width:8, height:8, borderRadius:'50%', background:st.color, display:'inline-block', boxShadow:`0 0 8px ${st.color}`, animation:st.pulse ? 'pulse 1.5s infinite' : 'none' }} />
                    <span style={{ fontSize:'0.72rem', color:st.color, fontWeight:700 }}>{cp.status.toUpperCase()}</span>
                  </div>
                </div>
                <div style={{ fontSize:'0.75rem', color:'#8899b4' }}>Active incidents: <span style={{ color:cp.incidents > 0 ? '#ff2d55' : '#00e676', fontWeight:700 }}>{cp.incidents}</span></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Radar + Events */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 3fr', gap:'1.5rem' }}>
        {/* Radar */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'1.5rem' }}>
          <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.75rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', marginBottom:'1rem' }}>THREAT RADAR</div>
          <div style={{ position:'relative', width:'100%', paddingBottom:'100%' }}>
            <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
              {[80, 60, 40, 20].map(r => (
                <div key={r} style={{ position:'absolute', width:`${r}%`, paddingBottom:`${r}%`, borderRadius:'50%', border:'1px solid rgba(0,212,255,0.15)', top:`${(100-r)/2}%`, left:`${(100-r)/2}%` }} />
              ))}
              {/* Sweep */}
              <div style={{ position:'absolute', inset:0, borderRadius:'50%', overflow:'hidden' }}>
                <div style={{ position:'absolute', top:'50%', left:'50%', width:'50%', height:1.5, background:'linear-gradient(90deg, rgba(0,212,255,0.8), transparent)', transformOrigin:'left center', transform:'translateY(-50%)', animation:'radar-sweep 3s linear infinite', boxShadow:'0 0 10px rgba(0,212,255,0.5)' }} />
              </div>
              <style>{`@keyframes radar-sweep { from{transform:translateY(-50%) rotate(0deg)} to{transform:translateY(-50%) rotate(360deg)} }`}</style>
              {/* Blips */}
              {events.filter(e => !e.resolved).map((e, i) => {
                const angle = (i * 137.5) % 360;
                const dist = 25 + (i * 17) % 35;
                const x = 50 + dist * Math.cos(angle * Math.PI / 180);
                const y = 50 + dist * Math.sin(angle * Math.PI / 180);
                const color = e.severity === 'high' ? '#ff2d55' : '#ffd700';
                return (
                  <div key={e.id} style={{ position:'absolute', width:8, height:8, background:color, borderRadius:'50%', left:`${x}%`, top:`${y}%`, transform:'translate(-50%, -50%)', boxShadow:`0 0 12px ${color}`, animation:'pulse 1s infinite' }} />
                );
              })}
              <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%, -50%)', width:6, height:6, background:'#00d4ff', borderRadius:'50%', boxShadow:'0 0 15px #00d4ff' }} />
            </div>
          </div>
          <div style={{ marginTop:'1rem' }}>
            {[{ label:'Critical Threats', val: events.filter(e => e.severity==='high' && !e.resolved).length, color:'#ff2d55' },
              { label:'Medium Alerts', val: events.filter(e => e.severity==='medium' && !e.resolved).length, color:'#ffd700' },
              { label:'All Clear', val: events.filter(e => e.severity==='low').length, color:'#00e676' }].map(s => (
              <div key={s.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.45rem 0', borderBottom:'1px solid rgba(255,255,255,0.04)' }}>
                <span style={{ fontSize:'0.78rem', color:'#8899b4' }}>{s.label}</span>
                <span style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.85rem', fontWeight:700, color:s.color }}>{s.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Events List */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, overflow:'hidden' }}>
          <div style={{ padding:'1.2rem 1.5rem', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.8rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px' }}>SECURITY INCIDENTS</div>
            <div style={{ display:'flex', gap:'0.5rem' }}>
              {Object.entries(counts).map(([k, v]) => (
                <button key={k} onClick={() => setFilter(k)} style={{
                  background:filter===k ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.03)',
                  border:`1px solid ${filter===k ? 'rgba(0,212,255,0.4)' : 'rgba(255,255,255,0.07)'}`,
                  color:filter===k ? '#00d4ff' : '#8899b4', padding:'0.3rem 0.8rem',
                  borderRadius:20, fontFamily:'Rajdhani, sans-serif', fontSize:'0.78rem',
                  fontWeight:700, cursor:'pointer', transition:'all 0.2s'
                }}>{k} ({v})</button>
              ))}
            </div>
          </div>

          <div style={{ padding:'1rem', maxHeight:500, overflowY:'auto' }}>
            {filtered.map((ev, i) => {
              const sev = getSeverity(ev.severity);
              return (
                <div key={ev.id} style={{
                  background:'rgba(255,255,255,0.02)', border:`1px solid rgba(255,255,255,0.06)`,
                  borderLeft:`3px solid ${sev.color}`, borderRadius:10, padding:'1.2rem',
                  marginBottom:'0.75rem', animation:`fadeUp 0.4s ease ${i*0.07}s both`,
                  opacity: ev.resolved ? 0.6 : 1
                }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.6rem' }}>
                    <div style={{ flex:1 }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.3rem' }}>
                        <span style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.72rem', fontWeight:700, color:'#8899b4', letterSpacing:'0.5px' }}>{ev.checkpoint}</span>
                        <span style={{ background:sev.bg, color:sev.color, border:`1px solid ${sev.border}`, borderRadius:20, padding:'0.1rem 0.5rem', fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.5px' }}>{sev.label}</span>
                        {ev.resolved ? <span style={{ background:'rgba(0,230,118,0.1)', color:'#00e676', border:'1px solid rgba(0,230,118,0.3)', borderRadius:20, padding:'0.1rem 0.5rem', fontSize:'0.65rem', fontWeight:700 }}>✓ RESOLVED</span>
                          : <span style={{ background:'rgba(255,45,85,0.1)', color:'#ff2d55', border:'1px solid rgba(255,45,85,0.3)', borderRadius:20, padding:'0.1rem 0.5rem', fontSize:'0.65rem', fontWeight:700, animation:'pulse 2s infinite' }}>● OPEN</span>}
                      </div>
                      <div style={{ fontSize:'1rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'0.5px' }}>{ev.event_type}</div>
                    </div>
                    <div style={{ textAlign:'right', flexShrink:0, marginLeft:'1rem' }}>
                      <div style={{ fontSize:'0.75rem', color:'#8899b4' }}>{ev.created_at?.slice(11, 16) || '—'}</div>
                      <div style={{ fontSize:'0.72rem', color:'#4a5568' }}>{ev.created_at?.slice(0, 10) || '—'}</div>
                    </div>
                  </div>

                  {ev.passenger_name && (
                    <div style={{ display:'inline-flex', alignItems:'center', gap:'0.4rem', background:'rgba(0,212,255,0.07)', border:'1px solid rgba(0,212,255,0.15)', borderRadius:20, padding:'0.2rem 0.7rem', marginBottom:'0.6rem' }}>
                      <span style={{ fontSize:'0.7rem', color:'#00d4ff' }}>👤 {ev.passenger_name}</span>
                    </div>
                  )}

                  <p style={{ color:'#8899b4', fontSize:'0.85rem', lineHeight:1.6, margin:'0 0 0.9rem', fontFamily:'Inter, sans-serif' }}>{ev.details}</p>

                  {!ev.resolved && (
                    <div style={{ display:'flex', gap:'0.75rem' }}>
                      <button onClick={() => resolve(ev.id)} style={{ background:'rgba(0,230,118,0.1)', border:'1px solid rgba(0,230,118,0.3)', color:'#00e676', borderRadius:6, padding:'0.4rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.82rem', fontWeight:700, cursor:'pointer', transition:'all 0.2s', letterSpacing:'0.5px' }}>✓ MARK RESOLVED</button>
                      {ev.severity === 'high' && (
                        <button style={{ background:'rgba(255,45,85,0.1)', border:'1px solid rgba(255,45,85,0.3)', color:'#ff2d55', borderRadius:6, padding:'0.4rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.82rem', fontWeight:700, cursor:'pointer', letterSpacing:'0.5px' }}>🚨 ESCALATE</button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
