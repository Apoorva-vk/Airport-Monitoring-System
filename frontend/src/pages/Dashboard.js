import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const mockFlightTrend = [
  { time: '00:00', flights: 12 }, { time: '04:00', flights: 8 },
  { time: '06:00', flights: 28 }, { time: '08:00', flights: 45 },
  { time: '10:00', flights: 38 }, { time: '12:00', flights: 52 },
  { time: '14:00', flights: 44 }, { time: '16:00', flights: 58 },
  { time: '18:00', flights: 62 }, { time: '20:00', flights: 48 },
  { time: '22:00', flights: 30 }, { time: '24:00', flights: 18 },
];

const statusColors = ['#00e676', '#ffd700', '#ff2d55', '#00d4ff'];

export default function Dashboard() {
  const [stats, setStats] = useState({ total_flights: 0, delayed_flights: 0, total_passengers: 0, unread_alerts: 0, open_security_events: 0, on_time_rate: 0 });
  const [flights, setFlights] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, f, a] = await Promise.all([
          axios.get('http://localhost:5000/api/stats'),
          axios.get('http://localhost:5000/api/flights'),
          axios.get('http://localhost:5000/api/alerts'),
        ]);
        setStats(s.data);
        setFlights(f.data.slice(0, 6));
        setAlerts(a.data.filter(x => !x.is_read).slice(0, 4));
      } catch {
        setStats({ total_flights: 8, delayed_flights: 2, total_passengers: 1594, unread_alerts: 4, open_security_events: 2, on_time_rate: 75.0 });
        setFlights([
          { id:1, flight_number:'AI-101', airline:'Air India', origin:'Mumbai', destination:'Delhi', departure_time:'06:00', status:'On Time', gate:'A1', terminal:'T1' },
          { id:2, flight_number:'6E-202', airline:'IndiGo', origin:'Bangalore', destination:'Chennai', departure_time:'07:30', status:'Delayed', gate:'B3', terminal:'T2' },
          { id:3, flight_number:'UK-404', airline:'Vistara', origin:'Hyderabad', destination:'Mumbai', departure_time:'10:15', status:'Boarding', gate:'D1', terminal:'T3' },
          { id:4, flight_number:'EK-606', airline:'Emirates', origin:'Dubai', destination:'Bangalore', departure_time:'13:30', status:'On Time', gate:'E1', terminal:'T2' },
          { id:5, flight_number:'QR-808', airline:'Qatar Airways', origin:'Doha', destination:'Delhi', departure_time:'15:45', status:'On Time', gate:'G1', terminal:'T2' },
          { id:6, flight_number:'BA-707', airline:'British Airways', origin:'London', destination:'Mumbai', departure_time:'14:00', status:'Delayed', gate:'F2', terminal:'T3' },
        ]);
        setAlerts([
          { id:1, type:'security', severity:'high', title:'Suspicious Passenger Flagged', message:'Passenger flagged at Gate G1 for screening', created_at:'2025-01-15 14:32' },
          { id:2, type:'flight', severity:'warning', title:'Flight Delay — 6E-202', message:'IndiGo flight delayed 45 min — technical issues', created_at:'2025-01-15 13:10' },
          { id:3, type:'baggage', severity:'warning', title:'Baggage Security Hold', message:'BAG-006 held for manual inspection', created_at:'2025-01-15 12:55' },
          { id:4, type:'system', severity:'critical', title:'Gate Change Alert', message:'BA-707 gate changed from F2 to F5', created_at:'2025-01-15 12:00' },
        ]);
      }
    };
    load();
  }, []);

  const statusData = [
    { name: 'On Time', value: stats.total_flights - stats.delayed_flights },
    { name: 'Delayed', value: stats.delayed_flights },
    { name: 'Cancelled', value: 1 },
    { name: 'Boarding', value: 2 },
  ];

  const getStatusStyle = (s) => {
    if (s === 'On Time') return { bg: 'rgba(0,230,118,0.12)', color: '#00e676', border: 'rgba(0,230,118,0.3)' };
    if (s === 'Delayed') return { bg: 'rgba(255,215,0,0.12)', color: '#ffd700', border: 'rgba(255,215,0,0.3)' };
    if (s === 'Boarding') return { bg: 'rgba(0,212,255,0.12)', color: '#00d4ff', border: 'rgba(0,212,255,0.3)' };
    return { bg: 'rgba(255,45,85,0.12)', color: '#ff2d55', border: 'rgba(255,45,85,0.3)' };
  };

  const getSeverityColor = (s) => {
    if (s === 'critical' || s === 'high') return '#ff2d55';
    if (s === 'warning') return '#ffd700';
    return '#00d4ff';
  };

  const statCards = [
    { label: 'Total Flights', value: stats.total_flights, sub: 'Scheduled Today', icon: '✈️', color: '#00d4ff', bg: 'rgba(0,212,255,0.08)' },
    { label: 'Passengers', value: stats.total_passengers?.toLocaleString(), sub: 'In Transit', icon: '👥', color: '#00f5d4', bg: 'rgba(0,245,212,0.08)' },
    { label: 'On-Time Rate', value: `${stats.on_time_rate}%`, sub: 'Flight Punctuality', icon: '⏱️', color: '#00e676', bg: 'rgba(0,230,118,0.08)' },
    { label: 'Active Alerts', value: stats.unread_alerts, sub: 'Require Attention', icon: '🔔', color: '#ff2d55', bg: 'rgba(255,45,85,0.08)' },
    { label: 'Delayed Flights', value: stats.delayed_flights, sub: 'Need Resolution', icon: '⚠️', color: '#ffd700', bg: 'rgba(255,215,0,0.08)' },
    { label: 'Security Events', value: stats.open_security_events, sub: 'Open Incidents', icon: '🛡️', color: '#ff6b35', bg: 'rgba(255,107,53,0.08)' },
  ];

  return (
    <div style={{ padding: '2rem', fontFamily: 'Rajdhani, sans-serif' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .stat-hover:hover { transform:translateY(-3px); border-color:rgba(0,212,255,0.35) !important; box-shadow:0 8px 30px rgba(0,0,0,0.3) !important; }
      `}</style>

      {/* Welcome bar */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'2rem', animation:'fadeUp 0.5s ease' }}>
        <div>
          <h1 style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.4rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px', margin:0 }}>Control Center</h1>
          <p style={{ color:'#8899b4', fontSize:'0.85rem', margin:'0.3rem 0 0', fontFamily:'Inter, sans-serif' }}>Live airport operations overview — all systems nominal</p>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', background:'rgba(0,230,118,0.08)', border:'1px solid rgba(0,230,118,0.25)', borderRadius:20, padding:'0.4rem 1rem' }}>
          <span style={{ width:8, height:8, background:'#00e676', borderRadius:'50%', boxShadow:'0 0 10px #00e676', display:'inline-block' }} />
          <span style={{ fontSize:'0.78rem', color:'#00e676', fontWeight:700, letterSpacing:'1px' }}>ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'1rem', marginBottom:'2rem' }}>
        {statCards.map((c, i) => (
          <div key={c.label} className="stat-hover" style={{
            background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)',
            borderRadius:14, padding:'1.4rem', transition:'all 0.3s ease',
            animation:`fadeUp 0.5s ease ${i * 0.07}s both`, position:'relative', overflow:'hidden'
          }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, ${c.color}80, transparent)` }} />
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
              <div style={{ width:40, height:40, background:c.bg, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem' }}>{c.icon}</div>
            </div>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.9rem', fontWeight:700, color:c.color, lineHeight:1, textShadow:`0 0 20px ${c.color}60` }}>{c.value}</div>
            <div style={{ fontSize:'0.88rem', fontWeight:700, color:'#e8f0fe', marginTop:'0.4rem', letterSpacing:'0.5px' }}>{c.label}</div>
            <div style={{ fontSize:'0.72rem', color:'#8899b4', marginTop:'0.2rem', textTransform:'uppercase', letterSpacing:'1px' }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:'1.5rem', marginBottom:'2rem' }}>
        {/* Area Chart */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'1.5rem' }}>
          <div style={{ marginBottom:'1.2rem' }}>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.82rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px' }}>FLIGHT TRAFFIC — TODAY</div>
            <div style={{ fontSize:'0.72rem', color:'#8899b4', marginTop:'0.2rem', letterSpacing:'1px', textTransform:'uppercase' }}>Hourly flight volume</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockFlightTrend}>
              <defs>
                <linearGradient id="flightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: '#8899b4', fontSize: 11, fontFamily: 'Rajdhani' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8899b4', fontSize: 11, fontFamily: 'Rajdhani' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0d1526', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 8, fontFamily: 'Rajdhani', color: '#e8f0fe' }} />
              <Area type="monotone" dataKey="flights" stroke="#00d4ff" strokeWidth={2} fill="url(#flightGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'1.5rem' }}>
          <div style={{ marginBottom:'1rem' }}>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.82rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px' }}>FLIGHT STATUS</div>
            <div style={{ fontSize:'0.72rem', color:'#8899b4', marginTop:'0.2rem', letterSpacing:'1px', textTransform:'uppercase' }}>Current breakdown</div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" paddingAngle={3}>
                {statusData.map((_, i) => <Cell key={i} fill={statusColors[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0d1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontFamily: 'Rajdhani', color: '#e8f0fe', fontSize: '0.85rem' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem', marginTop:'0.5rem' }}>
            {statusData.map((d, i) => (
              <div key={d.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:statusColors[i], display:'inline-block' }} />
                  <span style={{ fontSize:'0.82rem', color:'#8899b4' }}>{d.name}</span>
                </div>
                <span style={{ fontSize:'0.82rem', fontWeight:700, color:'#e8f0fe' }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flights + Alerts Row */}
      <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:'1.5rem' }}>
        {/* Flights Table */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, overflow:'hidden' }}>
          <div style={{ padding:'1.2rem 1.5rem', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.82rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px' }}>LIVE FLIGHT BOARD</div>
            <span style={{ fontSize:'0.72rem', color:'#8899b4', letterSpacing:'1px' }}>SHOWING 6 OF {stats.total_flights}</span>
          </div>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:'Rajdhani, sans-serif' }}>
              <thead>
                <tr>
                  {['Flight','Airline','Route','Dep.','Gate','Status'].map(h => (
                    <th key={h} style={{ padding:'0.7rem 1rem', textAlign:'left', fontSize:'0.68rem', textTransform:'uppercase', letterSpacing:'1.5px', color:'#8899b4', borderBottom:'1px solid rgba(255,255,255,0.06)', fontWeight:700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {flights.map((f, i) => {
                  const s = getStatusStyle(f.status);
                  return (
                    <tr key={f.id} style={{ borderBottom:'1px solid rgba(255,255,255,0.04)' }}
                      onMouseOver={e => e.currentTarget.style.background = 'rgba(0,212,255,0.03)'}
                      onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding:'0.85rem 1rem', color:'#00d4ff', fontWeight:700, fontSize:'0.9rem', letterSpacing:'0.5px' }}>{f.flight_number}</td>
                      <td style={{ padding:'0.85rem 1rem', color:'#e8f0fe', fontSize:'0.88rem' }}>{f.airline}</td>
                      <td style={{ padding:'0.85rem 1rem', color:'#8899b4', fontSize:'0.85rem' }}>{f.origin} → {f.destination}</td>
                      <td style={{ padding:'0.85rem 1rem', color:'#e8f0fe', fontSize:'0.88rem', fontFamily:'Orbitron, sans-serif', fontSize:'0.75rem' }}>{f.departure_time}</td>
                      <td style={{ padding:'0.85rem 1rem' }}>
                        <span style={{ background:'rgba(0,212,255,0.1)', color:'#00d4ff', border:'1px solid rgba(0,212,255,0.25)', borderRadius:4, padding:'0.15rem 0.5rem', fontSize:'0.75rem', fontWeight:700 }}>{f.terminal}/{f.gate}</span>
                      </td>
                      <td style={{ padding:'0.85rem 1rem' }}>
                        <span style={{ background:s.bg, color:s.color, border:`1px solid ${s.border}`, borderRadius:20, padding:'0.2rem 0.7rem', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.5px', textTransform:'uppercase' }}>{f.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts */}
        <div style={{ background:'#0f1a2e', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, overflow:'hidden' }}>
          <div style={{ padding:'1.2rem 1.5rem', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'0.82rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'1px' }}>LIVE ALERTS</div>
            <span style={{ background:'rgba(255,45,85,0.15)', color:'#ff2d55', border:'1px solid rgba(255,45,85,0.3)', borderRadius:20, padding:'0.15rem 0.6rem', fontSize:'0.7rem', fontWeight:700 }}>{alerts.length} NEW</span>
          </div>
          <div style={{ padding:'0.75rem' }}>
            {alerts.map(a => (
              <div key={a.id} style={{
                padding:'1rem', borderRadius:10, marginBottom:'0.6rem',
                background:'rgba(255,255,255,0.02)', borderLeft:`3px solid ${getSeverityColor(a.severity)}`,
                border:`1px solid rgba(255,255,255,0.05)`, borderLeft:`3px solid ${getSeverityColor(a.severity)}`
              }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.3rem' }}>
                  <div style={{ fontSize:'0.88rem', fontWeight:700, color:'#e8f0fe', lineHeight:1.2 }}>{a.title}</div>
                  <span style={{ background:`${getSeverityColor(a.severity)}20`, color:getSeverityColor(a.severity), border:`1px solid ${getSeverityColor(a.severity)}40`, borderRadius:20, padding:'0.1rem 0.5rem', fontSize:'0.6rem', fontWeight:700, marginLeft:'0.5rem', whiteSpace:'nowrap', textTransform:'uppercase' }}>{a.severity}</span>
                </div>
                <div style={{ fontSize:'0.8rem', color:'#8899b4', lineHeight:1.5 }}>{a.message}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
