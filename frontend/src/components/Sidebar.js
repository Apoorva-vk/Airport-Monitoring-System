import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', icon: '⬡', label: 'Dashboard', section: 'OVERVIEW' },
  { path: '/flights', icon: '✈', label: 'Flight Monitoring', section: 'OPERATIONS' },
  { path: '/passengers', icon: '👤', label: 'Passenger AI', section: 'OPERATIONS' },
  { path: '/baggage', icon: '🧳', label: 'Baggage Tracking', section: 'OPERATIONS' },
  { path: '/security', icon: '🛡', label: 'Security Monitor', section: 'SECURITY' },
  { path: '/alerts', icon: '🔔', label: 'Alerts & Notifications', section: 'SECURITY' },
];

export default function Sidebar({ user, setUser, isOpen, setIsOpen }) {
  const navigate = useNavigate();
  const location = useLocation();
  const sections = [...new Set(navItems.map(n => n.section))];

  const handleLogout = () => { setUser(null); navigate('/'); };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div onClick={() => setIsOpen(false)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.6)', zIndex:99, display:'none' }}
          className="mobile-overlay" />
      )}

      <aside style={{
        width: 260, minHeight: '100vh',
        background: '#0d1526',
        borderRight: '1px solid rgba(255,255,255,0.07)',
        position: 'fixed', top: 0, left: 0, zIndex: 100,
        display: 'flex', flexDirection: 'column',
        fontFamily: 'Rajdhani, sans-serif'
      }}>
        {/* Logo */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 40, height: 40, background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', boxShadow: '0 0 15px rgba(0,102,255,0.4)', flexShrink: 0
          }}>✈️</div>
          <div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem', fontWeight: 700, color: '#e8f0fe', letterSpacing: '2px' }}>AEROVISION</div>
            <div style={{ fontSize: '0.62rem', color: '#8899b4', letterSpacing: '2px', textTransform: 'uppercase' }}>Airport Intelligence</div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 0' }}>
          {sections.map(section => (
            <div key={section}>
              <div style={{ padding: '1.2rem 1.5rem 0.4rem', fontSize: '0.62rem', color: '#4a5568', letterSpacing: '2.5px', textTransform: 'uppercase', fontWeight: 700 }}>{section}</div>
              {navItems.filter(n => n.section === section).map(item => {
                const active = location.pathname === item.path;
                return (
                  <div key={item.path} onClick={() => navigate(item.path)} style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.7rem 1.5rem', cursor: 'pointer',
                    color: active ? '#00d4ff' : '#8899b4',
                    background: active ? 'rgba(0,212,255,0.07)' : 'transparent',
                    borderLeft: `3px solid ${active ? '#00d4ff' : 'transparent'}`,
                    transition: 'all 0.25s ease', fontSize: '0.95rem', fontWeight: active ? 600 : 500
                  }}
                    onMouseOver={e => { if (!active) { e.currentTarget.style.color = '#e8f0fe'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; } }}
                    onMouseOut={e => { if (!active) { e.currentTarget.style.color = '#8899b4'; e.currentTarget.style.background = 'transparent'; } }}>
                    <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>{item.icon}</span>
                    <span>{item.label}</span>
                    {active && <span style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#00d4ff', boxShadow: '0 0 8px #00d4ff' }} />}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User section */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{
              width: 36, height: 36, background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: 700, color: 'white', flexShrink: 0
            }}>{user?.name?.[0] || 'A'}</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#e8f0fe', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'Admin'}</div>
              <div style={{ fontSize: '0.65rem', color: '#8899b4', textTransform: 'uppercase', letterSpacing: '1px' }}>{user?.role || 'admin'}</div>
            </div>
          </div>
          <button onClick={handleLogout} style={{
            width: '100%', background: 'rgba(255,45,85,0.1)', border: '1px solid rgba(255,45,85,0.25)',
            color: '#ff2d55', borderRadius: 8, padding: '0.55rem', fontFamily: 'Rajdhani, sans-serif',
            fontSize: '0.82rem', fontWeight: 700, letterSpacing: '1px', cursor: 'pointer',
            textTransform: 'uppercase', transition: 'all 0.3s ease'
          }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,45,85,0.2)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,45,85,0.1)'; }}>
            ⏻ Logout
          </button>
        </div>
      </aside>
    </>
  );
}
