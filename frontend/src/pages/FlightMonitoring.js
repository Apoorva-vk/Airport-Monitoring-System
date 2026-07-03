import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MOCK_FLIGHTS = [
  { id:1, flight_number:'AI-101', airline:'Air India', origin:'Mumbai', destination:'Delhi', departure_time:'06:00', arrival_time:'08:15', status:'On Time', gate:'A1', terminal:'T1', aircraft_type:'Boeing 737', passengers:156, capacity:180, prediction:'On Time' },
  { id:2, flight_number:'6E-202', airline:'IndiGo', origin:'Bangalore', destination:'Chennai', departure_time:'07:30', arrival_time:'08:45', status:'Delayed', gate:'B3', terminal:'T2', aircraft_type:'Airbus A320', passengers:142, capacity:180, prediction:'45 min Delay' },
  { id:3, flight_number:'SG-303', airline:'SpiceJet', origin:'Delhi', destination:'Kolkata', departure_time:'09:00', arrival_time:'11:30', status:'On Time', gate:'C2', terminal:'T1', aircraft_type:'Boeing 737', passengers:168, capacity:180, prediction:'On Time' },
  { id:4, flight_number:'UK-404', airline:'Vistara', origin:'Hyderabad', destination:'Mumbai', departure_time:'10:15', arrival_time:'12:00', status:'Boarding', gate:'D1', terminal:'T3', aircraft_type:'Airbus A320', passengers:175, capacity:180, prediction:'On Time' },
  { id:5, flight_number:'AI-505', airline:'Air India', origin:'Chennai', destination:'Bangalore', departure_time:'11:00', arrival_time:'12:10', status:'On Time', gate:'A4', terminal:'T1', aircraft_type:'ATR 72', passengers:68, capacity:72, prediction:'On Time' },
  { id:6, flight_number:'EK-606', airline:'Emirates', origin:'Dubai', destination:'Bangalore', departure_time:'13:30', arrival_time:'19:00', status:'On Time', gate:'E1', terminal:'T2', aircraft_type:'Boeing 777', passengers:295, capacity:354, prediction:'On Time' },
  { id:7, flight_number:'BA-707', airline:'British Airways', origin:'London', destination:'Mumbai', departure_time:'14:00', arrival_time:'03:30+1', status:'Delayed', gate:'F2', terminal:'T3', aircraft_type:'Boeing 787', passengers:210, capacity:264, prediction:'2hr Delay' },
  { id:8, flight_number:'QR-808', airline:'Qatar Airways', origin:'Doha', destination:'Delhi', departure_time:'15:45', arrival_time:'20:15', status:'On Time', gate:'G1', terminal:'T2', aircraft_type:'Airbus A380', passengers:380, capacity:517, prediction:'On Time' },
];

const AIRLINES = ['Air India', 'IndiGo', 'SpiceJet', 'Vistara', 'Emirates', 'British Airways', 'Qatar Airways', 'Lufthansa', 'Singapore Airlines', 'Air France'];
const AIRPORTS = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Dubai', 'London', 'Doha', 'Frankfurt', 'Singapore', 'Paris'];
const AIRCRAFT = ['Boeing 737', 'Boeing 777', 'Boeing 787', 'Airbus A320', 'Airbus A321', 'Airbus A380', 'ATR 72'];

export default function FlightMonitoring() {
  const [flights, setFlights] = useState(MOCK_FLIGHTS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ flight_number:'', airline:'Air India', origin:'', destination:'', departure_time:'', arrival_time:'', status:'On Time', gate:'', terminal:'T1', aircraft_type:'Boeing 737', passengers:0, capacity:180 });

  useEffect(() => {
    axios.get('http://localhost:5000/api/flights').then(r => setFlights(r.data)).catch(() => {});
  }, []);

  const getS = (s) => {
    if (s === 'On Time') return { bg:'rgba(0,230,118,0.12)', color:'#00e676', border:'rgba(0,230,118,0.3)' };
    if (s === 'Delayed') return { bg:'rgba(255,215,0,0.12)', color:'#ffd700', border:'rgba(255,215,0,0.3)' };
    if (s === 'Boarding') return { bg:'rgba(0,212,255,0.12)', color:'#00d4ff', border:'rgba(0,212,255,0.3)' };
    if (s === 'Cancelled') return { bg:'rgba(255,45,85,0.12)', color:'#ff2d55', border:'rgba(255,45,85,0.3)' };
    return { bg:'rgba(255,107,53,0.12)', color:'#ff6b35', border:'rgba(255,107,53,0.3)' };
  };

  const filtered = flights.filter(f => {
    const matchFilter = filter === 'All' || f.status === filter;
    const matchSearch = !search || f.flight_number.toLowerCase().includes(search.toLowerCase()) || f.airline.toLowerCase().includes(search.toLowerCase()) || f.destination.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleAdd = async () => {
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/flights', form);
    } catch {}
    const newFlight = { ...form, id: Date.now(), prediction: 'On Time' };
    setFlights(prev => [...prev, newFlight]);
    setShowModal(false);
    setForm({ flight_number:'', airline:'Air India', origin:'', destination:'', departure_time:'', arrival_time:'', status:'On Time', gate:'', terminal:'T1', aircraft_type:'Boeing 737', passengers:0, capacity:180 });
    setLoading(false);
  };

  const handleDelete = (id) => {
    setFlights(prev => prev.filter(f => f.id !== id));
    axios.delete(`http://localhost:5000/api/flights/${id}`).catch(() => {});
  };

  const counts = { All: flights.length, 'On Time': flights.filter(f => f.status==='On Time').length, 'Delayed': flights.filter(f => f.status==='Delayed').length, 'Boarding': flights.filter(f => f.status==='Boarding').length };

  return (
    <div style={{ padding:'2rem', fontFamily:'Rajdhani, sans-serif' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .row-hover:hover { background:rgba(0,212,255,0.04) !important; }
        .add-btn:hover { transform:translateY(-1px); box-shadow:0 8px 25px rgba(0,102,255,0.4) !important; }
        .del-btn:hover { background:rgba(255,45,85,0.2) !important; }
        .fi:focus { outline:none; border-color:#00d4ff !important; background:rgba(0,212,255,0.05) !important; }
        .fi::placeholder { color:#4a5568; }
      `}</style>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem', animation:'fadeUp 0.5s ease' }}>
        <div>
          <h1 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.3rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>Flight Monitoring</h1>
          <p style={{ color:'#8899b4', fontSize:'0.85rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Real-time flight status with AI delay prediction</p>
        </div>
        <button className="add-btn" onClick={() => setShowModal(true)} style={{
          background:'linear-gradient(135deg, #0066ff, #00d4ff)', border:'none', color:'white',
          padding:'0.65rem 1.5rem', borderRadius:8, fontFamily:'Rajdhani, sans-serif',
          fontWeight:700, letterSpacing:'1px', cursor:'pointer', fontSize:'0.9rem',
          boxShadow:'0 4px 15px rgba(0,102,255,0.35)', transition:'all 0.3s ease'
        }}>+ ADD FLIGHT</button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display:'flex', gap:'0.75rem', marginBottom:'1.5rem', flexWrap:'wrap' }}>
        {Object.entries(counts).map(([k, v]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            background: filter===k ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${filter===k ? 'rgba(0,212,255,0.5)' : 'rgba(255,255,255,0.08)'}`,
            color: filter===k ? '#00d4ff' : '#8899b4',
            padding:'0.5rem 1.2rem', borderRadius:20, fontFamily:'Rajdhani, sans-serif',
            fontWeight:700, fontSize:'0.85rem', cursor:'pointer', letterSpacing:'0.5px',
            transition:'all 0.2s ease'
          }}>{k} <span style={{ opacity:0.7 }}>({v})</span></button>
        ))}
        <input className="fi" value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search flight, airline, destination..."
          style={{ marginLeft:'auto', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.5rem 1rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.9rem', minWidth:280, transition:'all 0.3s ease' }} />
      </div>

      {/* Table */}
      <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'rgba(0,0,0,0.2)' }}>
                {['Flight #','Airline','Origin','Destination','Departure','Arrival','Aircraft','Gate','Load','Status','AI Prediction','Actions'].map(h => (
                  <th key={h} style={{ padding:'0.85rem 1rem', textAlign:'left', fontSize:'0.66rem', textTransform:'uppercase', letterSpacing:'1.5px', color:'#8899b4', borderBottom:'1px solid rgba(255,255,255,0.07)', fontWeight:700, whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((f, i) => {
                const s = getS(f.status);
                const load = Math.round((f.passengers / f.capacity) * 100);
                const predColor = f.prediction === 'On Time' ? '#00e676' : '#ffd700';
                return (
                  <tr key={f.id} className="row-hover" style={{ borderBottom:'1px solid rgba(255,255,255,0.04)', transition:'background 0.2s', animation:`fadeUp 0.4s ease ${i*0.05}s both` }}>
                    <td style={{ padding:'0.9rem 1rem', color:'#00d4ff', fontWeight:700, fontFamily:'Orbitron, sans-serif', fontSize:'0.78rem', letterSpacing:'1px' }}>{f.flight_number}</td>
                    <td style={{ padding:'0.9rem 1rem', color:'#e8f0fe', fontSize:'0.88rem' }}>{f.airline}</td>
                    <td style={{ padding:'0.9rem 1rem', color:'#8899b4', fontSize:'0.85rem' }}>{f.origin}</td>
                    <td style={{ padding:'0.9rem 1rem', color:'#8899b4', fontSize:'0.85rem' }}>{f.destination}</td>
                    <td style={{ padding:'0.9rem 1rem', color:'#e8f0fe', fontFamily:'Orbitron, sans-serif', fontSize:'0.75rem' }}>{f.departure_time}</td>
                    <td style={{ padding:'0.9rem 1rem', color:'#e8f0fe', fontFamily:'Orbitron, sans-serif', fontSize:'0.75rem' }}>{f.arrival_time}</td>
                    <td style={{ padding:'0.9rem 1rem', color:'#8899b4', fontSize:'0.82rem', whiteSpace:'nowrap' }}>{f.aircraft_type}</td>
                    <td style={{ padding:'0.9rem 1rem' }}>
                      <span style={{ background:'rgba(0,212,255,0.08)', color:'#00d4ff', border:'1px solid rgba(0,212,255,0.2)', borderRadius:4, padding:'0.15rem 0.5rem', fontSize:'0.75rem', fontWeight:700 }}>{f.terminal}/{f.gate}</span>
                    </td>
                    <td style={{ padding:'0.9rem 1rem', minWidth:90 }}>
                      <div style={{ fontSize:'0.75rem', color:'#8899b4', marginBottom:'0.3rem' }}>{f.passengers}/{f.capacity}</div>
                      <div style={{ height:4, background:'rgba(255,255,255,0.08)', borderRadius:2, overflow:'hidden' }}>
                        <div style={{ height:'100%', width:`${load}%`, background:load>90?'#ff2d55':load>70?'#ffd700':'#00e676', borderRadius:2, transition:'width 0.5s ease' }} />
                      </div>
                    </td>
                    <td style={{ padding:'0.9rem 1rem' }}>
                      <span style={{ background:s.bg, color:s.color, border:`1px solid ${s.border}`, borderRadius:20, padding:'0.2rem 0.65rem', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.5px', textTransform:'uppercase', whiteSpace:'nowrap' }}>{f.status}</span>
                    </td>
                    <td style={{ padding:'0.9rem 1rem' }}>
                      <span style={{ color:predColor, fontSize:'0.82rem', fontWeight:700 }}>🤖 {f.prediction || 'On Time'}</span>
                    </td>
                    <td style={{ padding:'0.9rem 1rem' }}>
                      <button className="del-btn" onClick={() => handleDelete(f.id)} style={{ background:'rgba(255,45,85,0.1)', border:'1px solid rgba(255,45,85,0.25)', color:'#ff2d55', borderRadius:6, padding:'0.3rem 0.7rem', cursor:'pointer', fontFamily:'Rajdhani, sans-serif', fontSize:'0.8rem', fontWeight:700, transition:'all 0.2s ease' }}>✕ DEL</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Flight Modal */}
      {showModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', backdropFilter:'blur(8px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
          <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:20, padding:'2rem', width:'90%', maxWidth:640, maxHeight:'90vh', overflowY:'auto', position:'relative' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg, #0066ff, #00d4ff, #00f5d4)', borderRadius:'20px 20px 0 0' }} />
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
              <div>
                <h2 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>ADD NEW FLIGHT</h2>
                <p style={{ color:'#8899b4', fontSize:'0.8rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Enter flight details below</p>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'#8899b4', borderRadius:8, padding:'0.4rem 0.8rem', cursor:'pointer', fontFamily:'Rajdhani, sans-serif', fontSize:'1rem' }}>✕</button>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              {[
                { key:'flight_number', label:'Flight Number', placeholder:'AI-999' },
                { key:'gate', label:'Gate', placeholder:'A1' },
                { key:'departure_time', label:'Departure Time', placeholder:'08:00' },
                { key:'arrival_time', label:'Arrival Time', placeholder:'10:30' },
                { key:'passengers', label:'Passengers', placeholder:'150' },
                { key:'capacity', label:'Capacity', placeholder:'180' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display:'block', fontFamily:'Rajdhani, sans-serif', fontSize:'0.72rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'0.4rem' }}>{f.label}</label>
                  <input className="fi" type="text" value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} placeholder={f.placeholder}
                    style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.65rem 0.9rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.9rem', transition:'all 0.3s ease' }} />
                </div>
              ))}

              {[
                { key:'airline', label:'Airline', options:AIRLINES },
                { key:'origin', label:'Origin', options:AIRPORTS },
                { key:'destination', label:'Destination', options:AIRPORTS },
                { key:'aircraft_type', label:'Aircraft', options:AIRCRAFT },
                { key:'terminal', label:'Terminal', options:['T1','T2','T3','T4'] },
                { key:'status', label:'Status', options:['On Time','Delayed','Boarding','Cancelled','Landed'] },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display:'block', fontFamily:'Rajdhani, sans-serif', fontSize:'0.72rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'0.4rem' }}>{f.label}</label>
                  <select value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}
                    style={{ width:'100%', background:'#0d1526', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.65rem 0.9rem', fontFamily:'Rajdhani, sans-serif', fontSize:'0.9rem', cursor:'pointer' }}>
                    {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>

            <div style={{ display:'flex', gap:'1rem', marginTop:'1.5rem' }}>
              <button onClick={handleAdd} disabled={loading} style={{ flex:1, background:'linear-gradient(135deg, #0066ff, #00d4ff)', border:'none', color:'white', padding:'0.8rem', borderRadius:8, fontFamily:'Rajdhani, sans-serif', fontWeight:700, fontSize:'0.95rem', letterSpacing:'1.5px', cursor:'pointer', boxShadow:'0 4px 15px rgba(0,102,255,0.35)' }}>
                {loading ? '⏳ ADDING...' : '✈️ ADD FLIGHT'}
              </button>
              <button onClick={() => setShowModal(false)} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'#8899b4', padding:'0.8rem 1.5rem', borderRadius:8, fontFamily:'Rajdhani, sans-serif', fontWeight:700, fontSize:'0.95rem', cursor:'pointer' }}>CANCEL</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
