import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const pageTitles = {
  '/dashboard': { title: 'CONTROL CENTER', sub: 'Live Operations Overview' },
  '/flights': { title: 'FLIGHT MONITORING', sub: 'Real-time Flight Intelligence' },
  '/passengers': { title: 'PASSENGER AI', sub: 'Smart Passenger Management' },
  '/baggage': { title: 'BAGGAGE TRACKING', sub: 'End-to-End Baggage Journey' },
  '/security': { title: 'SECURITY MONITOR', sub: 'Smart Security Intelligence' },
  '/alerts': { title: 'ALERTS & NOTIFICATIONS', sub: 'Real-time Alert Center' },
};

export default function TopBar({ user, setSidebarOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const info = pageTitles[location.pathname] || { title: 'AEROVISION', sub: '' };
  const [unread, setUnread] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/alerts');
        setUnread(res.data.filter(a => !a.is_read).length);
      } catch { setUnread(3); }
    };
    fetchAlerts();
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, [location]);

  return (
    <header style={{
      padding: '0 2rem', height: 64,
      background: 'rgba(13,21,38,0.95)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'blur(10px)',
      fontFamily: 'Rajdhani, sans-serif'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem', fontWeight: 700, color: '#e8f0fe', letterSpacing: '2px' }}>{info.title}</div>
          <div style={{ fontSize: '0.7rem', color: '#8899b4', letterSpacing: '1px', textTransform: 'uppercase' }}>{info.sub}</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {/* Live clock */}
        <div style={{ textAlign: 'right', fontFamily: 'Orbitron, sans-serif' }}>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#00d4ff', letterSpacing: '2px' }}>
            {time.toLocaleTimeString('en-IN', { hour12: false })}
          </div>
          <div style={{ fontSize: '0.65rem', color: '#8899b4', letterSpacing: '1px', marginTop: '-2px' }}>
            {time.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' }).toUpperCase()}
          </div>
        </div>

        {/* Live indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(0,230,118,0.08)', border: '1px solid rgba(0,230,118,0.25)', borderRadius: 20, padding: '0.3rem 0.8rem' }}>
          <span style={{ width: 7, height: 7, background: '#00e676', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 8px #00e676', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: '0.72rem', color: '#00e676', fontWeight: 700, letterSpacing: '1px' }}>LIVE</span>
        </div>

        {/* Alerts bell */}
        <div onClick={() => navigate('/alerts')} style={{ position: 'relative', cursor: 'pointer', padding: '0.4rem', borderRadius: 8, transition: 'background 0.2s' }}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
          <span style={{ fontSize: '1.2rem' }}>🔔</span>
          {unread > 0 && (
            <span style={{
              position: 'absolute', top: 0, right: 0,
              background: '#ff2d55', color: 'white', borderRadius: '50%',
              width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.65rem', fontWeight: 700, border: '2px solid #0d1526'
            }}>{unread}</span>
          )}
        </div>

        {/* User avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 32, height: 32, background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.75rem', fontWeight: 700, color: 'white'
          }}>{user?.name?.[0] || 'A'}</div>
          <span style={{ fontSize: '0.88rem', color: '#e8f0fe', fontWeight: 500 }}>{user?.name?.split(' ')[0] || 'Admin'}</span>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </header>
  );
}
