import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      if (res.data.success) { setUser(res.data.user); navigate('/dashboard'); }
    } catch (err) {
      // Demo fallback
      if (form.email === 'admin@airport.com' && form.password === 'admin123') {
        setUser({ id: 0, name: 'Admin User', email: 'admin@airport.com', role: 'admin' });
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Try admin@airport.com / admin123');
      }
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#060b18', display: 'flex',
      alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', fontFamily: 'Inter, sans-serif'
    }}>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes flyAcross { from{transform:translateX(-150px)} to{transform:translateX(110vw)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        .login-input:focus { outline:none; border-color:#00d4ff !important; box-shadow:0 0 0 3px rgba(0,212,255,0.1); background:rgba(0,212,255,0.05) !important; }
        .login-btn:hover { transform:translateY(-2px); box-shadow:0 12px 40px rgba(0,102,255,0.6) !important; }
      `}</style>

      {/* BG orbs */}
      <div style={{ position:'fixed', width:600, height:600, borderRadius:'50%', top:'-20%', left:'-15%', background:'radial-gradient(circle, rgba(0,102,255,0.12) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'fixed', width:500, height:500, borderRadius:'50%', bottom:'-15%', right:'-10%', background:'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />

      {/* Grid */}
      <div style={{ position:'fixed', inset:0, backgroundImage:'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)', backgroundSize:'60px 60px', pointerEvents:'none' }} />

      {/* Flying plane */}
      <div style={{ position:'fixed', top:'20%', zIndex:1, animation:'flyAcross 20s linear infinite', pointerEvents:'none' }}>
        <svg viewBox="0 0 100 100" style={{ width:40, height:40, color:'rgba(0,212,255,0.4)', fill:'rgba(0,212,255,0.4)', filter:'drop-shadow(0 0 8px rgba(0,212,255,0.6))' }}>
          <path d="M85,50 L55,35 L50,10 L44,10 L48,35 L20,45 L15,40 L10,40 L13,50 L10,60 L15,60 L20,55 L48,65 L44,90 L50,90 L55,65 Z" />
        </svg>
      </div>

      {/* Rotating radar circle */}
      <div style={{ position:'fixed', right:'5%', top:'20%', width:200, height:200, border:'1px solid rgba(0,212,255,0.1)', borderRadius:'50%', pointerEvents:'none' }}>
        <div style={{ position:'absolute', inset:20, border:'1px solid rgba(0,212,255,0.08)', borderRadius:'50%' }} />
        <div style={{ position:'absolute', inset:40, border:'1px solid rgba(0,212,255,0.06)', borderRadius:'50%' }} />
        <div style={{ position:'absolute', top:'50%', left:'50%', width:'50%', height:1, background:'linear-gradient(90deg, rgba(0,212,255,0.6), transparent)', transformOrigin:'left center', transform:'translateY(-50%)', animation:'rotateSlow 4s linear infinite' }} />
      </div>

      <div style={{ width:'100%', maxWidth:480, padding:'2rem', animation:'fadeUp 0.6s ease', position:'relative', zIndex:10 }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
          <div style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:64, height:64, background:'linear-gradient(135deg, #0066ff, #00d4ff)', borderRadius:16, marginBottom:'1rem', boxShadow:'0 0 30px rgba(0,102,255,0.5)', fontSize:'1.8rem' }}>✈️</div>
          <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.5rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'3px' }}>AEROVISION</div>
          <div style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'0.75rem', color:'#8899b4', letterSpacing:'3px', textTransform:'uppercase', marginTop:4 }}>Airport Management Platform</div>
        </div>

        {/* Card */}
        <div style={{
          background:'rgba(13,21,38,0.95)', border:'1px solid rgba(255,255,255,0.08)',
          borderRadius:20, padding:'2.5rem', backdropFilter:'blur(20px)',
          boxShadow:'0 20px 60px rgba(0,0,0,0.5)', position:'relative', overflow:'hidden'
        }}>
          <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg, #0066ff, #00d4ff, #00f5d4)' }} />

          <h2 style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'1.5rem', fontWeight:700, color:'#e8f0fe', marginBottom:'0.3rem', letterSpacing:'1px' }}>Welcome Back</h2>
          <p style={{ fontFamily:'Inter, sans-serif', fontSize:'0.85rem', color:'#8899b4', marginBottom:'2rem' }}>Sign in to access the control center</p>

          {error && (
            <div style={{ background:'rgba(255,45,85,0.1)', border:'1px solid rgba(255,45,85,0.3)', borderRadius:8, padding:'0.75rem 1rem', marginBottom:'1.5rem', color:'#ff2d55', fontFamily:'Inter, sans-serif', fontSize:'0.85rem' }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom:'1.2rem' }}>
              <label style={{ display:'block', fontFamily:'Rajdhani, sans-serif', fontSize:'0.78rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'0.5rem' }}>Email Address</label>
              <input className="login-input" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="admin@airport.com" required
                style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.75rem 1rem', fontFamily:'Inter, sans-serif', fontSize:'0.9rem', transition:'all 0.3s ease' }} />
            </div>
            <div style={{ marginBottom:'1.8rem' }}>
              <label style={{ display:'block', fontFamily:'Rajdhani, sans-serif', fontSize:'0.78rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'0.5rem' }}>Password</label>
              <input className="login-input" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="••••••••" required
                style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.75rem 1rem', fontFamily:'Inter, sans-serif', fontSize:'0.9rem', transition:'all 0.3s ease' }} />
            </div>

            <button className="login-btn" type="submit" disabled={loading} style={{
              width:'100%', background:'linear-gradient(135deg, #0066ff, #00d4ff)',
              border:'none', color:'white', padding:'0.85rem', borderRadius:8,
              fontFamily:'Rajdhani, sans-serif', fontWeight:700, fontSize:'1rem',
              letterSpacing:'2px', cursor:'pointer', transition:'all 0.3s ease',
              boxShadow:'0 6px 25px rgba(0,102,255,0.4)', opacity: loading ? 0.7 : 1
            }}>
              {loading ? '⏳ SIGNING IN...' : '🚀 LAUNCH DASHBOARD'}
            </button>
          </form>

          <div style={{ textAlign:'center', marginTop:'1.5rem', fontFamily:'Inter, sans-serif', fontSize:'0.85rem', color:'#8899b4' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color:'#00d4ff', textDecoration:'none', fontWeight:600 }}>Register here</Link>
          </div>

          <div style={{ marginTop:'1.5rem', padding:'0.75rem', background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.15)', borderRadius:8, textAlign:'center' }}>
            <div style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'0.75rem', color:'#8899b4', letterSpacing:'1px', marginBottom:'0.25rem' }}>DEMO CREDENTIALS</div>
            <div style={{ fontFamily:'Inter, sans-serif', fontSize:'0.82rem', color:'#00d4ff' }}>admin@airport.com / admin123</div>
          </div>
        </div>

        <div style={{ textAlign:'center', marginTop:'1.5rem' }}>
          <Link to="/" style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'0.85rem', color:'#8899b4', textDecoration:'none', letterSpacing:'1px' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
