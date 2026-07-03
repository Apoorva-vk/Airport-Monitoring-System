import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AirplaneIcon = ({ style, className }) => (
  <svg viewBox="0 0 100 100" style={style} className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M85,50 L55,35 L50,10 L44,10 L48,35 L20,45 L15,40 L10,40 L13,50 L10,60 L15,60 L20,55 L48,65 L44,90 L50,90 L55,65 Z" fill="currentColor"/>
  </svg>
);

export default function LandingPage() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random()
    }));

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(s => {
        s.opacity += (Math.random() - 0.5) * 0.02;
        s.opacity = Math.max(0.1, Math.min(1, s.opacity));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 220, 255, ${s.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#060b18', position: 'relative', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      {/* Stars canvas */}
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />

      {/* Animated gradient orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', width: 700, height: 700,
          borderRadius: '50%', top: '-20%', left: '-10%',
          background: 'radial-gradient(circle, rgba(0,102,255,0.12) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute', width: 500, height: 500,
          borderRadius: '50%', bottom: '-10%', right: '-5%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
          animation: 'float 6s ease-in-out infinite reverse'
        }} />
        <div style={{
          position: 'absolute', width: 300, height: 300,
          borderRadius: '50%', top: '40%', right: '20%',
          background: 'radial-gradient(circle, rgba(0,245,212,0.08) 0%, transparent 70%)',
          animation: 'float 10s ease-in-out infinite'
        }} />
      </div>

      {/* Flying planes */}
      <style>{`
        @keyframes flyAcross { from { transform: translateX(-200px) translateY(0px); } to { transform: translateX(110vw) translateY(-30px); } }
        @keyframes flyAcross2 { from { transform: translateX(-200px) translateY(0); } to { transform: translateX(110vw) translateY(20px); } }
        @keyframes flyUp { from { transform: translateX(110vw) translateY(0) scaleX(-1); } to { transform: translateX(-200px) translateY(-40px) scaleX(-1); } }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
        @keyframes pulse-ring { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2.5);opacity:0} }
        @keyframes counter { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes grid-move { from{background-position:0 0} to{background-position:60px 60px} }
        @keyframes slide-right { from{width:0} to{width:100%} }
        .plane-1 { animation: flyAcross 18s linear infinite; animation-delay: 0s; }
        .plane-2 { animation: flyAcross2 25s linear infinite; animation-delay: 8s; }
        .plane-3 { animation: flyUp 22s linear infinite; animation-delay: 4s; }
        .hero-title { animation: counter 1s ease 0.3s both; }
        .hero-sub { animation: counter 1s ease 0.6s both; }
        .hero-desc { animation: counter 1s ease 0.9s both; }
        .hero-btns { animation: counter 1s ease 1.2s both; }
        .hero-stats { animation: counter 1s ease 1.5s both; }
        .feature-card { transition: all 0.3s ease; }
        .feature-card:hover { transform: translateY(-8px); border-color: rgba(0,212,255,0.5) !important; box-shadow: 0 20px 40px rgba(0,212,255,0.1) !important; }
      `}</style>

      {/* Plane 1 - large */}
      <div className="plane-1" style={{ position: 'fixed', top: '15%', zIndex: 1, pointerEvents: 'none' }}>
        <AirplaneIcon style={{ width: 60, height: 60, color: 'rgba(0,212,255,0.5)', filter: 'drop-shadow(0 0 10px rgba(0,212,255,0.6))' }} />
        <div style={{ position: 'absolute', right: '100%', top: '50%', width: 120, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4))', transform: 'translateY(-50%)' }} />
      </div>

      {/* Plane 2 - small */}
      <div className="plane-2" style={{ position: 'fixed', top: '60%', zIndex: 1, pointerEvents: 'none' }}>
        <AirplaneIcon style={{ width: 35, height: 35, color: 'rgba(0,245,212,0.4)', filter: 'drop-shadow(0 0 8px rgba(0,245,212,0.5))' }} />
        <div style={{ position: 'absolute', right: '100%', top: '50%', width: 80, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,245,212,0.3))', transform: 'translateY(-50%)' }} />
      </div>

      {/* Plane 3 - coming from right */}
      <div className="plane-3" style={{ position: 'fixed', top: '35%', zIndex: 1, pointerEvents: 'none' }}>
        <AirplaneIcon style={{ width: 45, height: 45, color: 'rgba(255,215,0,0.35)', filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.4))' }} />
      </div>

      {/* Grid lines overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        animation: 'grid-move 20s linear infinite'
      }} />

      {/* NAVBAR */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'linear-gradient(180deg, rgba(6,11,24,0.95) 0%, transparent 100%)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 42, height: 42, background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(0,102,255,0.5)', fontSize: '1.2rem'
          }}>✈️</div>
          <div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', fontWeight: 700, color: '#e8f0fe', letterSpacing: '2px' }}>AEROVISION</div>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '0.65rem', color: '#8899b4', letterSpacing: '3px', textTransform: 'uppercase' }}>Airport Intelligence</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button onClick={() => navigate('/login')} style={{
            background: 'transparent', border: '1px solid rgba(0,212,255,0.4)',
            color: '#00d4ff', padding: '0.5rem 1.5rem', borderRadius: 6,
            fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, letterSpacing: '1px',
            cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.3s ease'
          }} onMouseOver={e => { e.target.background = 'rgba(0,212,255,0.1)'; e.target.style.background = 'rgba(0,212,255,0.1)'; }}
             onMouseOut={e => { e.target.style.background = 'transparent'; }}>
            LOGIN
          </button>
          <button onClick={() => navigate('/register')} style={{
            background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
            border: 'none', color: 'white', padding: '0.5rem 1.5rem', borderRadius: 6,
            fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, letterSpacing: '1px',
            cursor: 'pointer', fontSize: '0.9rem', boxShadow: '0 4px 15px rgba(0,102,255,0.4)'
          }}>
            GET STARTED
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '6rem 2rem 4rem', position: 'relative', zIndex: 2 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          background: 'rgba(0,102,255,0.1)', border: '1px solid rgba(0,212,255,0.3)',
          borderRadius: 20, padding: '0.4rem 1rem', marginBottom: '2rem',
          fontFamily: 'Rajdhani, sans-serif', fontSize: '0.8rem', letterSpacing: '2px',
          color: '#00d4ff', textTransform: 'uppercase'
        }}>
          <span style={{ width: 8, height: 8, background: '#00e676', borderRadius: '50%', display: 'inline-block', animation: 'pulse-ring 1.5s infinite' }} />
          AI-Powered Airport Intelligence Platform
        </div>

        <h1 className="hero-title" style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          fontWeight: 900, lineHeight: 1.1,
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 50%, #00f5d4 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          THE FUTURE OF<br />AIRPORT OPERATIONS
        </h1>

        <p className="hero-sub" style={{
          fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
          color: '#8899b4', maxWidth: 600, margin: '0 auto 1rem',
          letterSpacing: '1px', fontWeight: 500
        }}>
          Real-time monitoring • AI predictions • Smart security • Complete visibility
        </p>

        <p className="hero-desc" style={{
          fontFamily: 'Inter, sans-serif', fontSize: '1rem',
          color: '#6b7a96', maxWidth: 520, margin: '0 auto 2.5rem', lineHeight: 1.7
        }}>
          AeroVision brings together flight operations, passenger management, baggage tracking, and security intelligence in one powerful platform built for the modern airport.
        </p>

        <div className="hero-btns" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => navigate('/login')} style={{
            background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
            border: 'none', color: 'white', padding: '1rem 2.5rem',
            borderRadius: 8, fontFamily: 'Rajdhani, sans-serif', fontWeight: 700,
            fontSize: '1rem', letterSpacing: '2px', cursor: 'pointer',
            boxShadow: '0 8px 30px rgba(0,102,255,0.5)',
            transition: 'all 0.3s ease', textTransform: 'uppercase'
          }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
             onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            🚀 Launch Dashboard
          </button>
          <button onClick={() => navigate('/register')} style={{
            background: 'transparent', border: '1px solid rgba(0,212,255,0.4)',
            color: '#00d4ff', padding: '1rem 2.5rem', borderRadius: 8,
            fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '1rem',
            letterSpacing: '2px', cursor: 'pointer', textTransform: 'uppercase',
            transition: 'all 0.3s ease'
          }} onMouseOver={e => { e.currentTarget.style.background = 'rgba(0,212,255,0.08)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
             onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            Register Now →
          </button>
        </div>

        {/* Live stats */}
        <div className="hero-stats" style={{ display: 'flex', gap: '3rem', marginTop: '4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { val: '840+', label: 'Daily Flights', color: '#00d4ff' },
            { val: '124K', label: 'Passengers/Day', color: '#00f5d4' },
            { val: '99.7%', label: 'System Uptime', color: '#00e676' },
            { val: '<2s', label: 'Alert Response', color: '#ffd700' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '2rem', fontWeight: 700, color: s.color, textShadow: `0 0 20px ${s.color}80` }}>{s.val}</div>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '0.75rem', color: '#8899b4', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '0.3rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding: '6rem 2rem', position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem', color: '#00d4ff', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '1rem' }}>Platform Modules</div>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 700, color: '#e8f0fe' }}>Everything You Need To<br />
              <span style={{ background: 'linear-gradient(135deg, #00d4ff, #00f5d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Operate Smarter</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '✈️', title: 'Flight Monitoring', desc: 'Real-time tracking of all flights with departure/arrival status, gate assignments, delays, and AI-powered prediction engine.', color: '#00d4ff', badge: 'LIVE' },
              { icon: '🧠', title: 'AI Passenger Intelligence', desc: 'Smart risk assessment, biometric screening support, automated flagging, and real-time passenger status tracking across all gates.', color: '#00f5d4', badge: 'AI' },
              { icon: '🧳', title: 'Baggage Tracking', desc: 'End-to-end baggage journey simulation from check-in through security, sorting belts, loading to aircraft hold.', color: '#ffd700', badge: 'SMART' },
              { icon: '🛡️', title: 'Security Intelligence', desc: 'Multi-checkpoint monitoring, automated incident alerts, threat level assessment and resolution workflow.', color: '#ff6b35', badge: 'SECURE' },
              { icon: '🔔', title: 'Alert & Notifications', desc: 'Real-time alerts with severity classification, push notifications, and complete audit trail for all events.', color: '#ff2d55', badge: 'REAL-TIME' },
              { icon: '📊', title: 'Analytics Dashboard', desc: 'Comprehensive performance metrics, operational efficiency KPIs, and predictive analytics with visual charts.', color: '#00e676', badge: 'INSIGHTS' },
            ].map(f => (
              <div key={f.title} className="feature-card" style={{
                background: 'rgba(13,21,38,0.9)', border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16, padding: '2rem', cursor: 'default',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                  <div style={{
                    width: 52, height: 52, background: `${f.color}15`,
                    border: `1px solid ${f.color}40`,
                    borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem'
                  }}>{f.icon}</div>
                  <span style={{
                    background: `${f.color}15`, border: `1px solid ${f.color}40`,
                    color: f.color, padding: '0.2rem 0.6rem', borderRadius: 20,
                    fontFamily: 'Rajdhani, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px'
                  }}>{f.badge}</span>
                </div>
                <h3 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.2rem', fontWeight: 700, color: '#e8f0fe', marginBottom: '0.7rem', letterSpacing: '0.5px' }}>{f.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.87rem', color: '#6b7a96', lineHeight: 1.7 }}>{f.desc}</p>
                <div style={{ marginTop: '1.2rem', height: 1, background: `linear-gradient(90deg, ${f.color}40, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '6rem 2rem', position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <div style={{
          maxWidth: 700, margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(0,102,255,0.1), rgba(0,212,255,0.05))',
          border: '1px solid rgba(0,212,255,0.2)', borderRadius: 24, padding: '4rem 3rem',
          position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #0066ff, #00d4ff, transparent)' }} />
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛫</div>
          <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.8rem', fontWeight: 700, color: '#e8f0fe', marginBottom: '1rem' }}>Ready For Takeoff?</h2>
          <p style={{ fontFamily: 'Inter, sans-serif', color: '#8899b4', marginBottom: '2rem', lineHeight: 1.7 }}>
            Join airport operators worldwide using AeroVision to streamline operations, enhance security, and deliver exceptional passenger experiences.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={() => navigate('/register')} style={{
              background: 'linear-gradient(135deg, #0066ff, #00d4ff)', border: 'none',
              color: 'white', padding: '0.9rem 2.5rem', borderRadius: 8,
              fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '1rem',
              letterSpacing: '1.5px', cursor: 'pointer', boxShadow: '0 8px 30px rgba(0,102,255,0.4)'
            }}>CREATE ACCOUNT</button>
            <button onClick={() => navigate('/login')} style={{
              background: 'transparent', border: '1px solid rgba(0,212,255,0.4)',
              color: '#00d4ff', padding: '0.9rem 2.5rem', borderRadius: 8,
              fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '1rem',
              letterSpacing: '1.5px', cursor: 'pointer'
            }}>SIGN IN</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative', zIndex: 2 }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem', color: '#4a5568', letterSpacing: '2px' }}>
          AEROVISION © 2025 — SMART AIRPORT INTELLIGENCE PLATFORM
        </div>
      </footer>
    </div>
  );
}
