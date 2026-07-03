import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MOCK = [
  { id:1, name:'Rahul Sharma', passport:'IN123456', nationality:'Indian', flight_number:'AI-101', destination:'Delhi', seat:'12A', status:'Boarded', risk_level:'Low' },
  { id:2, name:'Priya Patel', passport:'IN234567', nationality:'Indian', flight_number:'AI-101', destination:'Delhi', seat:'15C', status:'Checked In', risk_level:'Low' },
  { id:3, name:'Amit Kumar', passport:'IN345678', nationality:'Indian', flight_number:'6E-202', destination:'Chennai', seat:'8B', status:'Security Check', risk_level:'Medium' },
  { id:4, name:'Sarah Johnson', passport:'US456789', nationality:'American', flight_number:'EK-606', destination:'Bangalore', seat:'32A', status:'Boarded', risk_level:'Low' },
  { id:5, name:'Mohammed Ali', passport:'PK567890', nationality:'Pakistani', flight_number:'EK-606', destination:'Bangalore', seat:'14D', status:'Security Hold', risk_level:'High' },
  { id:6, name:'Zhang Wei', passport:'CN678901', nationality:'Chinese', flight_number:'QR-808', destination:'Delhi', seat:'22B', status:'Checked In', risk_level:'Low' },
  { id:7, name:'Emma Williams', passport:'GB789012', nationality:'British', flight_number:'BA-707', destination:'Mumbai', seat:'5A', status:'Boarding', risk_level:'Low' },
];

export default function PassengerMonitoring() {
  const [passengers, setPassengers] = useState(MOCK);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/passengers').then(r => setPassengers(r.data)).catch(() => {});
  }, []);

  const getRisk = (r) => {
    if (r === 'High') return { bg:'rgba(255,45,85,0.12)', color:'#ff2d55', border:'rgba(255,45,85,0.3)' };
    if (r === 'Medium') return { bg:'rgba(255,215,0,0.12)', color:'#ffd700', border:'rgba(255,215,0,0.3)' };
    return { bg:'rgba(0,230,118,0.12)', color:'#00e676', border:'rgba(0,230,118,0.3)' };
  };

  const getStatus = (s) => {
    if (s === 'Boarded') return { color:'#00e676' };
    if (s === 'Security Hold') return { color:'#ff2d55' };
    if (s === 'Security Check') return { color:'#ffd700' };
    if (s === 'Boarding') return { color:'#00d4ff' };
    return { color:'#8899b4' };
  };

  const handleAIScan = (p) => {
    setSelected(p);
    setScanning(true);
    setTimeout(() => setScanning(false), 2000);
  };

  const filtered = passengers.filter(p => {
    const matchF = filter === 'All' || p.risk_level === filter;
    const matchS = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.passport.toLowerCase().includes(search.toLowerCase());
    return matchF && matchS;
  });

  const counts = { All: passengers.length, High: passengers.filter(p => p.risk_level==='High').length, Medium: passengers.filter(p => p.risk_level==='Medium').length, Low: passengers.filter(p => p.risk_level==='Low').length };

  const getAIInsights = (p) => {
    const insights = {
      'High': ['⚠️ Flagged in watch list database', '🔴 Travel pattern anomaly detected', '📋 Requires manual screening', '🚨 Secondary inspection recommended'],
      'Medium': ['⚡ Unusual travel frequency noted', '📊 Profile requires verification', '👁️ Enhanced monitoring active', '📝 Document verification needed'],
      'Low': ['✅ Clean security record', '📗 Travel history verified', '🟢 Biometric match confirmed', '✈️ Cleared for boarding'],
    };
    return insights[p.risk_level] || insights['Low'];
  };

  return (
    <div style={{ padding:'2rem', fontFamily:'Rajdhani, sans-serif' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scanLine { 0%{top:0} 100%{top:100%} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .row-h:hover { background:rgba(0,212,255,0.03) !important; cursor:pointer; }
        .fi:focus { outline:none; border-color:#00d4ff !important; background:rgba(0,212,255,0.05) !important; }
        .fi::placeholder { color:#4a5568; }
      `}</style>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem', animation:'fadeUp 0.5s ease' }}>
        <div>
          <h1 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>AI Passenger Intelligence</h1>
          <p style={{ color:'#8899b4', fontSize:'0.85rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Smart risk assessment & real-time passenger monitoring</p>
        </div>
        {/* AI Stats */}
        <div style={{ display:'flex', gap:'1rem' }}>
          {[
            { label:'High Risk', value:counts.High, color:'#ff2d55' },
            { label:'Medium Risk', value:counts.Medium, color:'#ffd700' },
            { label:'Cleared', value:counts.Low, color:'#00e676' },
          ].map(s => (
            <div key={s.label} style={{ background:'rgba(255,255,255,0.03)', border:`1px solid ${s.color}30`, borderRadius:10, padding:'0.6rem 1.2rem', textAlign:'center' }}>
              <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:'0.7rem', color:'#8899b4', letterSpacing:'1px', textTransform:'uppercase' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:'0.75rem', marginBottom:'1.5rem', flexWrap:'wrap' }}>
        {Object.entries(counts).map(([k, v]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            background:filter===k ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.03)',
            border:`1px solid ${filter===k ? 'rgba(0,212,255,0.5)' : 'rgba(255,255,255,0.08)'}`,
            color:filter===k ? '#00d4ff' : '#8899b4',
            padding:'0.5rem 1.2rem', borderRadius:20, fontFamily:'Rajdhani, sans-serif',
            fontWeight:700, fontSize:'0.85rem', cursor:'pointer', transition:'all 0.2s'
          }}>{k} <span style={{ opacity:0.7 }}>({v})</span></button>
        ))}
        <input className="fi" value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search name, passport..."
          style={{ marginLeft:'auto', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.5rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.9rem', minWidth:240, transition:'all 0.3s' }} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:selected ? '3fr 1.5fr' : '1fr', gap:'1.5rem' }}>
        {/* Table */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, overflow:'hidden' }}>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'rgba(0,0,0,0.2)' }}>
                  {['Passenger','Passport','Nationality','Flight','Destination','Seat','Status','Risk Level','AI Scan'].map(h => (
                    <th key={h} style={{ padding:'0.85rem 1rem', textAlign:'left', fontSize:'0.66rem', textTransform:'uppercase', letterSpacing:'1.5px', color:'#8899b4', borderBottom:'1px solid rgba(255,255,255,0.07)', fontWeight:700, whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => {
                  const risk = getRisk(p.risk_level);
                  const stat = getStatus(p.status);
                  const isSelected = selected?.id === p.id;
                  return (
                    <tr key={p.id} className="row-h" onClick={() => setSelected(isSelected ? null : p)}
                      style={{ borderBottom:'1px solid rgba(255,255,255,0.04)', background:isSelected ? 'rgba(0,212,255,0.05)' : 'transparent', transition:'background 0.2s', animation:`fadeUp 0.4s ease ${i*0.05}s both` }}>
                      <td style={{ padding:'0.9rem 1rem' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'0.7rem' }}>
                          <div style={{ width:34, height:34, background:`linear-gradient(135deg, ${risk.color}30, ${risk.color}10)`, border:`1px solid ${risk.color}40`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.85rem', color:risk.color, fontWeight:700, flexShrink:0 }}>{p.name[0]}</div>
                          <span style={{ color:'#e8f0fe', fontWeight:600, fontSize:'0.9rem' }}>{p.name}</span>
                        </div>
                      </td>
                      <td style={{ padding:'0.9rem 1rem', color:'#8899b4', fontFamily:'Orbitron, sans-serif', fontSize:'0.72rem' }}>{p.passport}</td>
                      <td style={{ padding:'0.9rem 1rem', color:'#8899b4', fontSize:'0.85rem' }}>{p.nationality}</td>
                      <td style={{ padding:'0.9rem 1rem', color:'#00d4ff', fontWeight:700, fontSize:'0.82rem', letterSpacing:'0.5px' }}>{p.flight_number}</td>
                      <td style={{ padding:'0.9rem 1rem', color:'#8899b4', fontSize:'0.85rem' }}>{p.destination}</td>
                      <td style={{ padding:'0.9rem 1rem', color:'#e8f0fe', fontSize:'0.88rem', fontWeight:600 }}>{p.seat}</td>
                      <td style={{ padding:'0.9rem 1rem', color:stat.color, fontSize:'0.85rem', fontWeight:600 }}>{p.status}</td>
                      <td style={{ padding:'0.9rem 1rem' }}>
                        <span style={{ background:risk.bg, color:risk.color, border:`1px solid ${risk.border}`, borderRadius:20, padding:'0.2rem 0.65rem', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.5px', textTransform:'uppercase' }}>{p.risk_level}</span>
                      </td>
                      <td style={{ padding:'0.9rem 1rem' }}>
                        <button onClick={e => { e.stopPropagation(); handleAIScan(p); }} style={{
                          background:'linear-gradient(135deg, rgba(0,102,255,0.2), rgba(0,212,255,0.2))',
                          border:'1px solid rgba(0,212,255,0.35)', color:'#00d4ff', borderRadius:6,
                          padding:'0.3rem 0.8rem', cursor:'pointer', fontFamily:'Rajdhani, sans-serif',
                          fontSize:'0.78rem', fontWeight:700, letterSpacing:'0.5px', transition:'all 0.2s'
                        }}>🧠 SCAN</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Detail Panel */}
        {selected && (
          <div style={{ background:'#0f1a2e', border:'1px solid rgba(0,212,255,0.2)', borderRadius:14, padding:'1.5rem', position:'relative', overflow:'hidden', animation:'fadeUp 0.3s ease' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg, #0066ff, #00d4ff)' }} />

            {/* Scan animation */}
            {scanning && (
              <div style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:5 }}>
                <div style={{ position:'absolute', left:0, right:0, height:2, background:'linear-gradient(90deg, transparent, #00d4ff, transparent)', animation:'scanLine 0.8s ease-out 2', top:'0%', boxShadow:'0 0 20px #00d4ff' }} />
                <div style={{ position:'absolute', inset:0, background:'rgba(0,212,255,0.03)', animation:'pulse 0.5s ease infinite' }} />
              </div>
            )}

            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.2rem' }}>
              <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.78rem', fontWeight:700, color:'#00d4ff', letterSpacing:'1px' }}>AI PASSENGER PROFILE</div>
              <button onClick={() => setSelected(null)} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'#8899b4', borderRadius:6, padding:'0.2rem 0.6rem', cursor:'pointer', fontSize:'0.85rem' }}>✕</button>
            </div>

            {/* Avatar */}
            <div style={{ textAlign:'center', marginBottom:'1.2rem' }}>
              <div style={{ width:70, height:70, margin:'0 auto 0.75rem', background:`linear-gradient(135deg, ${getRisk(selected.risk_level).color}30, ${getRisk(selected.risk_level).color}10)`, border:`2px solid ${getRisk(selected.risk_level).color}`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem', color:getRisk(selected.risk_level).color, fontWeight:700, position:'relative' }}>
                {selected.name[0]}
                {selected.risk_level === 'High' && <span style={{ position:'absolute', top:-3, right:-3, width:16, height:16, background:'#ff2d55', borderRadius:'50%', border:'2px solid #0f1a2e', animation:'pulse 1s infinite' }} />}
              </div>
              <div style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'1.1rem', fontWeight:700, color:'#e8f0fe' }}>{selected.name}</div>
              <div style={{ fontSize:'0.75rem', color:'#8899b4', letterSpacing:'1.5px', marginTop:'0.2rem' }}>{selected.passport} · {selected.nationality}</div>
            </div>

            {/* Info */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem', marginBottom:'1.2rem' }}>
              {[
                { label:'Flight', value:selected.flight_number, color:'#00d4ff' },
                { label:'Seat', value:selected.seat, color:'#e8f0fe' },
                { label:'Status', value:selected.status, color:getStatus(selected.status).color },
                { label:'Risk Level', value:selected.risk_level, color:getRisk(selected.risk_level).color },
              ].map(r => (
                <div key={r.label} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:8, padding:'0.65rem 0.85rem' }}>
                  <div style={{ fontSize:'0.65rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'0.25rem' }}>{r.label}</div>
                  <div style={{ fontSize:'0.9rem', fontWeight:700, color:r.color }}>{r.value}</div>
                </div>
              ))}
            </div>

            {/* AI Insights */}
            <div>
              <div style={{ fontSize:'0.68rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'2px', marginBottom:'0.75rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
                <span style={{ width:6, height:6, background:'#00d4ff', borderRadius:'50%', display:'inline-block', boxShadow:'0 0 8px #00d4ff', animation:'pulse 1.5s infinite' }} />
                AI ASSESSMENT INSIGHTS
              </div>
              {getAIInsights(selected).map((insight, i) => (
                <div key={i} style={{ background:'rgba(0,212,255,0.04)', border:'1px solid rgba(0,212,255,0.1)', borderRadius:8, padding:'0.6rem 0.85rem', marginBottom:'0.5rem', fontSize:'0.83rem', color:'#8899b4', fontFamily:'Inter, sans-serif', lineHeight:1.4 }}>{insight}</div>
              ))}
            </div>

            {selected.risk_level === 'High' && (
              <button style={{ width:'100%', marginTop:'1rem', background:'linear-gradient(135deg, rgba(255,45,85,0.2), rgba(255,45,85,0.1))', border:'1px solid rgba(255,45,85,0.4)', color:'#ff2d55', borderRadius:8, padding:'0.75rem', fontFamily:'Rajdhani, sans-serif', fontWeight:700, fontSize:'0.88rem', letterSpacing:'1px', cursor:'pointer' }}>
                🚨 ESCALATE TO SECURITY
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
