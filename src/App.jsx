import React, { useState } from 'react';
import TraderDashboard from './components/TraderDashboard';
import HandshakeTransfer from './components/HandshakeTransfer';
import ProximityMap from './components/ProximityMap';
import ImporterConsole from './components/ImporterConsole';
import { User, Shield, Layers, MapPin } from 'lucide-react';

export default function App() {
  const [role, setRole] = useState('trader');
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-obsidian)' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid var(--border-glass)', background: 'rgba(13, 15, 20, 0.8)', zIndex: '100' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--gradient-creme)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#000', fontSize: '20px', fontFamily: 'var(--font-display)' }}>C</div>
          <span className="font-display" style={{ fontSize: '22px', fontWeight: 'bold', letterSpacing: '1px' }}>CREME</span>
        </div>
        <div style={{ display: 'flex', background: '#12161c', padding: '4px', borderRadius: '30px', border: '1px solid var(--border-glass)' }}>
          <button onClick={() => { setRole('trader'); setActiveTab('dashboard'); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: '24px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', transition: 'var(--transition-smooth)', backgroundColor: role === 'trader' ? 'var(--creme-gold)' : 'transparent', color: role === 'trader' ? '#000' : 'var(--text-secondary)' }}><User size={16} /> Retail Trader</button>
          <button onClick={() => setRole('importer')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: '24px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', transition: 'var(--transition-smooth)', backgroundColor: role === 'importer' ? 'var(--creme-gold)' : 'transparent', color: role === 'importer' ? '#000' : 'var(--text-secondary)' }}><Shield size={16} /> Importer Console</button>
        </div>
      </header>
      <div style={{ display: 'flex', flex: '1' }}>
        {role === 'trader' && (
          <aside style={{ width: '260px', borderRight: '1px solid var(--border-glass)', padding: '32px 16px', display: 'flex', flexDirection: 'column', gap: '12px', background: '#090b0e' }}>
            <button onClick={() => setActiveTab('dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderRadius: '12px', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', fontSize: '15px', fontWeight: '600', backgroundColor: activeTab === 'dashboard' ? 'rgba(214, 175, 55, 0.1)' : 'transparent', color: activeTab === 'dashboard' ? 'var(--creme-gold)' : 'var(--text-secondary)', borderLeft: activeTab === 'dashboard' ? '3px solid var(--creme-gold)' : '3px solid transparent' }}><Layers size={18} /> Terminal Hub</button>
            <button onClick={() => setActiveTab('handshake')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderRadius: '12px', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', fontSize: '15px', fontWeight: '600', backgroundColor: activeTab === 'handshake' ? 'rgba(214, 175, 55, 0.1)' : 'transparent', color: activeTab === 'handshake' ? 'var(--creme-gold)' : 'var(--text-secondary)', borderLeft: activeTab === 'handshake' ? '3px solid var(--creme-gold)' : '3px solid transparent' }}><User size={18} /> Handshake P2P</button>
            <button onClick={() => setActiveTab('map')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderRadius: '12px', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', fontSize: '15px', fontWeight: '600', backgroundColor: activeTab === 'map' ? 'rgba(214, 175, 55, 0.1)' : 'transparent', color: activeTab === 'map' ? 'var(--creme-gold)' : 'var(--text-secondary)', borderLeft: activeTab === 'map' ? '3px solid var(--creme-gold)' : '3px solid transparent' }}><MapPin size={18} /> Proximity Map</button>
          </aside>
        )}
        <main style={{ flex: '1', padding: '40px', overflowY: 'auto', maxHeight: 'calc(100vh - 70px)' }} className="custom-scrollbar">
          {role === 'trader' ? (
            <>
              {activeTab === 'dashboard' && <TraderDashboard />}
              {activeTab === 'handshake' && <HandshakeTransfer />}
              {activeTab === 'map' && <ProximityMap />}
            </>
          ) : ( <ImporterConsole /> )}
        </main>
      </div>
    </div>
  );
}
