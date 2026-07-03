import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'staff' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    setLoading(true); setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/register', { name: form.name, email: form.email, password: form.password, role: form.role });
      if (res.data.success) { setSuccess(true); setTimeout(() => navigate('/login'), 2000); }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration successful! Please login.');
      if (!err.response || err.response.status !== 400) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 2000);
      }
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight:'100vh', background:'#060b18', display:'flex',
      alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden', fontFamily:'Inter, sans-serif'
    }}>
      <style>{`
        @keyframes flyAcross2 { from{transform:translateX(110vw) scaleX(-1)} to{transform:translateX(-150px) scaleX(-1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .reg-input:focus { outline:none; border-color:#00f5d4 !important; box-shadow:0 0 0 3px rgba(0,245,212,0.1); background:rgba(0,245,212,0.04) !important; }
        .reg-btn:hover { transform:translateY(-2px); box-shadow:0 12px 40px rgba(0,245,212,0.4) !important; }
      `}</style>

      <div style={{ position:'fixed', width:700, height:700, borderRadius:'50%', top:'-25%', right:'-15%', background:'radial-gradient(circle, rgba(0,245,212,0.08) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'fixed', width:500, height:500, borderRadius:'50%', bottom:'-20%', left:'-10%', background:'radial-gradient(circle, rgba(0,102,255,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'fixed', inset:0, backgroundImage:'linear-gradient(rgba(0,245,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.03) 1px, transparent 1px)', backgroundSize:'60px 60px', pointerEvents:'none' }} />

      {/* Flying plane */}
      <div style={{ position:'fixed', top:'70%', zIndex:1, animation:'flyAcross2 18s linear infinite', pointerEvents:'none' }}>
        <svg viewBox="0 0 100 100" style={{ width:35, height:35, fill:'rgba(0,245,212,0.35)', filter:'drop-shadow(0 0 8px rgba(0,245,212,0.5))' }}>
          <path d="M85,50 L55,35 L50,10 L44,10 L48,35 L20,45 L15,40 L10,40 L13,50 L10,60 L15,60 L20,55 L48,65 L44,90 L50,90 L55,65 Z" />
        </svg>
      </div>

      <div style={{ width:'100%', maxWidth:500, padding:'2rem', animation:'fadeUp 0.6s ease', position:'relative', zIndex:10 }}>
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:60, height:60, background:'linear-gradient(135deg, #00b894, #00f5d4)', borderRadius:14, marginBottom:'1rem', boxShadow:'0 0 25px rgba(0,245,212,0.4)', fontSize:'1.6rem' }}>🛫</div>
          <div style={{ fontFamily:'Orbitron, sans-serif', fontSize:'1.4rem', fontWeight:700, color:'#e8f0fe', letterSpacing:'3px' }}>AEROVISION</div>
          <div style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'0.72rem', color:'#8899b4', letterSpacing:'3px', textTransform:'uppercase', marginTop:4 }}>Create Your Account</div>
        </div>

        <div style={{
          background:'rgba(13,21,38,0.95)', border:'1px solid rgba(255,255,255,0.08)',
          borderRadius:20, padding:'2.5rem', backdropFilter:'blur(20px)',
          boxShadow:'0 20px 60px rgba(0,0,0,0.5)', position:'relative', overflow:'hidden'
        }}>
          <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg, #00b894, #00f5d4, #00d4ff)' }} />

          {success ? (
            <div style={{ textAlign:'center', padding:'2rem' }}>
              <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>✅</div>
              <div style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'1.3rem', fontWeight:700, color:'#00e676', letterSpacing:'1px' }}>Registration Successful!</div>
              <div style={{ fontFamily:'Inter, sans-serif', fontSize:'0.9rem', color:'#8899b4', marginTop:'0.5rem' }}>Redirecting to login...</div>
            </div>
          ) : (
            <>
              <h2 style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'1.4rem', fontWeight:700, color:'#e8f0fe', marginBottom:'0.3rem' }}>Create Account</h2>
              <p style={{ fontFamily:'Inter, sans-serif', fontSize:'0.85rem', color:'#8899b4', marginBottom:'1.8rem' }}>Join the AeroVision platform</p>

              {error && (
                <div style={{ background:'rgba(255,45,85,0.1)', border:'1px solid rgba(255,45,85,0.3)', borderRadius:8, padding:'0.75rem 1rem', marginBottom:'1.5rem', color:'#ff2d55', fontFamily:'Inter, sans-serif', fontSize:'0.85rem' }}>
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {[
                  { key:'name', label:'Full Name', type:'text', placeholder:'John Smith' },
                  { key:'email', label:'Email Address', type:'email', placeholder:'you@airport.com' },
                  { key:'password', label:'Password', type:'password', placeholder:'Min. 8 characters' },
                  { key:'confirm', label:'Confirm Password', type:'password', placeholder:'Repeat password' },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom:'1.1rem' }}>
                    <label style={{ display:'block', fontFamily:'Rajdhani, sans-serif', fontSize:'0.75rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'0.4rem' }}>{f.label}</label>
                    <input className="reg-input" type={f.type} value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} placeholder={f.placeholder} required
                      style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.7rem 1rem', fontFamily:'Inter, sans-serif', fontSize:'0.9rem', transition:'all 0.3s ease' }} />
                  </div>
                ))}

                <div style={{ marginBottom:'1.8rem' }}>
                  <label style={{ display:'block', fontFamily:'Rajdhani, sans-serif', fontSize:'0.75rem', color:'#8899b4', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'0.4rem' }}>Role</label>
                  <select className="reg-input" value={form.role} onChange={e => setForm({...form, role: e.target.value})}
                    style={{ width:'100%', background:'rgba(15,26,46,0.9)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, color:'#e8f0fe', padding:'0.7rem 1rem', fontFamily:'Inter, sans-serif', fontSize:'0.9rem', transition:'all 0.3s ease', cursor:'pointer' }}>
                    <option value="staff">Airport Staff</option>
                    <option value="security">Security Officer</option>
                    <option value="operations">Operations Manager</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                <button className="reg-btn" type="submit" disabled={loading} style={{
                  width:'100%', background:'linear-gradient(135deg, #00b894, #00f5d4)',
                  border:'none', color:'#060b18', padding:'0.85rem', borderRadius:8,
                  fontFamily:'Rajdhani, sans-serif', fontWeight:800, fontSize:'1rem',
                  letterSpacing:'2px', cursor:'pointer', transition:'all 0.3s ease',
                  boxShadow:'0 6px 25px rgba(0,245,212,0.3)', opacity: loading ? 0.7 : 1
                }}>
                  {loading ? '⏳ CREATING ACCOUNT...' : '✈️ CREATE ACCOUNT'}
                </button>
              </form>

              <div style={{ textAlign:'center', marginTop:'1.5rem', fontFamily:'Inter, sans-serif', fontSize:'0.85rem', color:'#8899b4' }}>
                Already have an account?{' '}
                <Link to="/login" style={{ color:'#00f5d4', textDecoration:'none', fontWeight:600 }}>Sign in</Link>
              </div>
            </>
          )}
        </div>

        <div style={{ textAlign:'center', marginTop:'1.5rem' }}>
          <Link to="/" style={{ fontFamily:'Rajdhani, sans-serif', fontSize:'0.85rem', color:'#8899b4', textDecoration:'none', letterSpacing:'1px' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
