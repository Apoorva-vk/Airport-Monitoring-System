import React, { useEffect, useState } from 'react';
import axios from 'axios';

const STAGES = ['Checked In', 'Check-in Counter', 'Security Scanner', 'Baggage Sorting', 'In Transit', 'Aircraft Hold', 'Loaded', 'Delivered'];

const MOCK = [
  { id:1, tag_id:'BAG-001', passenger_name:'Rahul Sharma', flight_number:'AI-101', weight:23.5, status:'Loaded', location:'Aircraft Hold Bay 3' },
  { id:2, tag_id:'BAG-002', passenger_name:'Rahul Sharma', flight_number:'AI-101', weight:18.2, status:'Loaded', location:'Aircraft Hold Bay 3' },
  { id:3, tag_id:'BAG-003', passenger_name:'Priya Patel', flight_number:'AI-101', weight:21.0, status:'In Transit', location:'Baggage Belt 2' },
  { id:4, tag_id:'BAG-004', passenger_name:'Amit Kumar', flight_number:'6E-202', weight:15.5, status:'Security Scanner', location:'Security Scanner 4' },
  { id:5, tag_id:'BAG-005', passenger_name:'Sarah Johnson', flight_number:'EK-606', weight:28.0, status:'Checked In', location:'Check-in Counter' },
  { id:6, tag_id:'BAG-006', passenger_name:'Mohammed Ali', flight_number:'EK-606', weight:9.5, status:'Security Scanner', location:'Security Office — HOLD' },
  { id:7, tag_id:'BAG-007', passenger_name:'Emma Williams', flight_number:'BA-707', weight:22.0, status:'In Transit', location:'Baggage Belt 1' },
];

export default function BaggageTracking() {
  const [baggage, setBaggage] = useState(MOCK);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/baggage').then(r => setBaggage(r.data)).catch(() => {});
  }, []);

  const getStageIndex = (status) => STAGES.findIndex(s => s === status);

  const getStatusColor = (s) => {
    if (s === 'Loaded' || s === 'Delivered') return '#00e676';
    if (s === 'Security Scanner') return '#ffd700';
    if (s === 'In Transit' || s === 'Baggage Sorting') return '#00d4ff';
    if (s === 'Aircraft Hold') return '#00f5d4';
    return '#8899b4';
  };

  const advanceBag = async (bag) => {
    try { await axios.post(`http://localhost:5000/api/baggage/${bag.id}/advance`); } catch {}
    const idx = getStageIndex(bag.status);
    const next = STAGES[Math.min(idx + 1, STAGES.length - 1)];
    setBaggage(prev => prev.map(b => b.id === bag.id ? { ...b, status: next, location: next } : b));
    if (selected?.id === bag.id) setSelected(prev => ({ ...prev, status: next, location: next }));
  };

  const filtered = baggage.filter(b =>
    !search || b.tag_id.toLowerCase().includes(search.toLowerCase()) || b.passenger_name?.toLowerCase().includes(search.toLowerCase()) || b.flight_number?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding:'2rem', fontFamily:'Rajdhani, sans-serif' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes conveyor { 0%{background-position:0 0} 100%{background-position:60px 0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .row-h:hover { background:rgba(0,212,255,0.03) !important; cursor:pointer; }
        .fi:focus { outline:none; border-color:#00d4ff !important; background:rgba(0,212,255,0.05) !important; }
        .fi::placeholder { color:#4a5568; }
        .adv-btn:hover { transform:translateY(-1px); background:rgba(0,245,212,0.2) !important; }
      `}</style>

      <div style={{ marginBottom:'2rem', animation:'fadeUp 0.5s ease' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
          <div>
            <h1 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>Baggage Tracking</h1>
            <p style={{ color:'#8899b4', fontSize:'0.85rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Real-time end-to-end baggage journey simulation</p>
          </div>
          <div style={{ display:'flex', gap:'1rem' }}>
            {[
              { label:'Total Bags', value:baggage.length, color:'#00d4ff' },
              { label:'In Transit', value:baggage.filter(b => b.status==='In Transit').length, color:'#00f5d4' },
              { label:'Loaded', value:baggage.filter(b => b.status==='Loaded').length, color:'#00e676' },
              { label:'On Hold', value:baggage.filter(b => b.status==='Security Scanner').length, color:'#ffd700' },
            ].map(s => (
              <div key={s.label} style={{ background:'rgba(255,255,255,0.03)', border:`1px solid ${s.color}30`, borderRadius:10, padding:'0.6rem 1.1rem', textAlign:'center' }}>
                <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:s.color }}>{s.value}</div>
                <div style={{ fontSize:'0.67rem', color:'#8899b4', letterSpacing:'1px', textTransform:'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conveyor belt visual */}
      <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'1.5rem', marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.8rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', marginBottom:'1.2rem' }}>BAGGAGE PIPELINE — STAGES</div>
        <div style={{ position:'relative' }}>
          {/* Track line */}
          <div style={{ position:'absolute', top:'50%', left:0, right:0, height:3, background:'linear-gradient(90deg, rgba(0,212,255,0.5), rgba(0,245,212,0.5))', transform:'translateY(-50%)', borderRadius:2,
            backgroundImage:'repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 22px)',
            animation:'conveyor 2s linear infinite'
          }} />
          <div style={{ display:'flex', justifyContent:'space-between', position:'relative', zIndex:2 }}>
            {STAGES.map((stage, i) => {
              const count = baggage.filter(b => b.status === stage).length;
              const isActive = count > 0;
              return (
                <div key={stage} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'0.5rem', flex:1 }}>
                  <div style={{
                    width:36, height:36, borderRadius:'50%',
                    background: isActive ? 'linear-gradient(135deg, #0066ff, #00d4ff)' : 'rgba(255,255,255,0.05)',
                    border: isActive ? '2px solid #00d4ff' : '2px solid rgba(255,255,255,0.1)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontFamily:'Orbitron, sans-serif', fontSize:'0.75rem', fontWeight:700,
                    color: isActive ? 'white' : '#4a5568',
                    boxShadow: isActive ? '0 0 15px rgba(0,212,255,0.4)' : 'none',
                    transition:'all 0.3s', position:'relative'
                  }}>
                    {i + 1}
                    {isActive && count > 0 && (
                      <span style={{ position:'absolute', top:-6, right:-6, background:'#00d4ff', color:'#060b18', borderRadius:'50%', width:18, height:18, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.6rem', fontWeight:800, border:'2px solid #0f1a2e' }}>{count}</span>
                    )}
                  </div>
                  <div style={{ fontSize:'0.62rem', color: isActive ? '#00d4ff' : '#4a5568', textAlign:'center', textTransform:'uppercase', letterSpacing:'0.5px', fontWeight:700, maxWidth:70 }}>{stage}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ marginBottom:'1.5rem' }}>
        <input className="fi" value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search tag ID, passenger, flight..."
          style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.6rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.9rem', width:320, transition:'all 0.3s' }} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:selected ? '1.8fr 1fr' : '1fr', gap:'1.5rem' }}>
        {/* Bag Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'1rem', alignContent:'start' }}>
          {filtered.map((bag, i) => {
            const stageIdx = getStageIndex(bag.status);
            const pct = Math.round((stageIdx / (STAGES.length - 1)) * 100);
            const color = getStatusColor(bag.status);
            const isSelected = selected?.id === bag.id;
            return (
              <div key={bag.id} onClick={() => setSelected(isSelected ? null : bag)} style={{
                background: isSelected ? 'rgba(0,212,255,0.06)' : '#0f1a2e',
                border:`1px solid ${isSelected ? 'rgba(0,212,255,0.4)' : 'rgba(255,255,255,0.07)'}`,
                borderRadius:12, padding:'1.2rem', cursor:'pointer', transition:'all 0.3s ease',
                animation:`fadeUp 0.4s ease ${i*0.07}s both`
              }}
                onMouseOver={e => !isSelected && (e.currentTarget.style.borderColor = 'rgba(0,212,255,0.2)')}
                onMouseOut={e => !isSelected && (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}>
                
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.85rem' }}>
                  <div>
                    <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.85rem', fontWeight:700, color:'#00d4ff', letterSpacing:'1px' }}>{bag.tag_id}</div>
                    <div style={{ fontSize:'0.8rem', color:'#8899b4', marginTop:'0.2rem' }}>{bag.passenger_name}</div>
                  </div>
                  <span style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'0.7rem', fontWeight:700, color:'#8899b4', background:'rgba(0,212,255,0.08)', border:'1px solid rgba(0,212,255,0.2)', borderRadius:4, padding:'0.15rem 0.5rem', letterSpacing:'0.5px' }}>{bag.flight_number}</span>
                </div>

                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.75rem' }}>
                  <span style={{ fontSize:'0.78rem', color:'#8899b4' }}>⚖️ {bag.weight} kg</span>
                  <span style={{ background:`${color}15`, color, border:`1px solid ${color}30`, borderRadius:20, padding:'0.15rem 0.6rem', fontSize:'0.7rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px' }}>{bag.status}</span>
                </div>

                <div style={{ marginBottom:'0.75rem' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.4rem' }}>
                    <span style={{ fontSize:'0.72rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1px' }}>Journey Progress</span>
                    <span style={{ fontSize:'0.72rem', color:color, fontWeight:700 }}>{pct}%</span>
                  </div>
                  <div style={{ height:4, background:'rgba(255,255,255,0.06)', borderRadius:2, overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${pct}%`, background:`linear-gradient(90deg, #0066ff, ${color})`, borderRadius:2, transition:'width 0.5s ease' }} />
                  </div>
                </div>

                <div style={{ fontSize:'0.78rem', color:'#8899b4', marginBottom:'0.85rem' }}>📍 {bag.location}</div>

                {bag.status !== 'Delivered' && (
                  <button className="adv-btn" onClick={e => { e.stopPropagation(); advanceBag(bag); }} style={{
                    width:'100%', background:'rgba(0,245,212,0.08)', border:'1px solid rgba(0,245,212,0.25)', color:'#00f5d4',
                    borderRadius:8, padding:'0.5rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.82rem', fontWeight:700,
                    letterSpacing:'0.5px', cursor:'pointer', transition:'all 0.3s'
                  }}>▶ ADVANCE TO NEXT STAGE</button>
                )}
              </div>
            );
          })}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{ background:'#0f1a2e', border:'1px solid rgba(0,212,255,0.2)', borderRadius:14, padding:'1.5rem', position:'relative', overflow:'hidden', alignSelf:'start', animation:'fadeUp 0.3s ease' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg, #0066ff, #00d4ff)' }} />
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.2rem' }}>
              <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.78rem', fontWeight:700, color:'#00d4ff', letterSpacing:'1px' }}>BAGGAGE DETAIL</div>
              <button onClick={() => setSelected(null)} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'#8899b4', borderRadius:6, padding:'0.2rem 0.6rem', cursor:'pointer' }}>✕</button>
            </div>

            <div style={{ textAlign:'center', marginBottom:'1.2rem' }}>
              <div style={{ fontSize:'3rem', marginBottom:'0.5rem' }}>🧳</div>
              <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.1rem', fontWeight:700, color:'#00d4ff' }}>{selected.tag_id}</div>
              <div style={{ color:'#8899b4', fontSize:'0.85rem', marginTop:'0.25rem' }}>{selected.passenger_name}</div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.7rem', marginBottom:'1.2rem' }}>
              {[
                { label:'Flight', value:selected.flight_number },
                { label:'Weight', value:`${selected.weight} kg` },
                { label:'Status', value:selected.status, color:getStatusColor(selected.status) },
                { label:'Stage', value:`${getStageIndex(selected.status) + 1}/${STAGES.length}` },
              ].map(r => (
                <div key={r.label} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:8, padding:'0.65rem 0.85rem' }}>
                  <div style={{ fontSize:'0.63rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'0.25rem' }}>{r.label}</div>
                  <div style={{ fontSize:'0.9rem', fontWeight:700, color:r.color || '#e8f0fe' }}>{r.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom:'1.2rem' }}>
              <div style={{ fontSize:'0.68rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'2px', marginBottom:'0.85rem' }}>JOURNEY STAGES</div>
              {STAGES.map((stage, i) => {
                const current = getStageIndex(selected.status);
                const done = i < current;
                const active = i === current;
                return (
                  <div key={stage} style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.5rem' }}>
                    <div style={{ width:22, height:22, borderRadius:'50%', background:done ? '#00e676' : active ? '#00d4ff' : 'rgba(255,255,255,0.05)', border:`1px solid ${done?'#00e676':active?'#00d4ff':'rgba(255,255,255,0.1)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.65rem', flexShrink:0, boxShadow:active?'0 0 10px #00d4ff':'none', animation:active?'pulse 1.5s infinite':'' }}>
                      {done ? '✓' : i + 1}
                    </div>
                    <span style={{ fontSize:'0.82rem', color:done ? '#00e676' : active ? '#00d4ff' : '#4a5568', fontWeight:active||done ? 700 : 400 }}>{stage}</span>
                    {active && <span style={{ marginLeft:'auto', width:6, height:6, borderRadius:'50%', background:'#00d4ff', boxShadow:'0 0 8px #00d4ff', animation:'pulse 1s infinite' }} />}
                  </div>
                );
              })}
            </div>

            <div style={{ fontSize:'0.8rem', color:'#8899b4', padding:'0.75rem', background:'rgba(0,212,255,0.05)', borderRadius:8, border:'1px solid rgba(0,212,255,0.1)' }}>
              📍 Current Location: <span style={{ color:'#00d4ff', fontWeight:700 }}>{selected.location}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
