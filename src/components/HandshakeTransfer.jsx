import React, { useState } from 'react';
import { Camera, HelpCircle } from 'lucide-react';

export default function HandshakeTransfer() {
  const [step, setStep] = useState(1);
  const [targetTrader, setTargetTrader] = useState('');
  const [photos, setPhotos] = useState([false, false, false]);

  const peers = [
    { id: '1', name: 'Mama Mwangi', market: 'Gikomba Sector 4', demand: 'Mens Mixed Clothing', distance: '45m' },
    { id: '2', name: 'Josphat Textiles', market: 'Gikomba Lane C', demand: 'Children Cotton CCR', distance: '120m' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Handshake Liquidity Protocol</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Offload static lines instantly onto peers matching localized high demand profiles.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
        <div className="glass-panel">
          {step === 1 && (
            <div>
              <h3 style={{ marginBottom: '12px', color: 'var(--creme-gold)' }}>Initialize Shift Matrix</h3>
              {peers.map(p => (
                <div key={p.id} onClick={() => setTargetTrader(p.name)} style={{ padding: '12px', marginBottom: '10px', borderRadius: '8px', background: targetTrader === p.name ? 'rgba(214,175,55,0.05)' : '#060709', cursor: 'pointer', border: '1px solid var(--border-glass)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong>{p.name}</strong><span>{p.distance}</span></div>
                  <div style={{ color: 'var(--mpesa-emerald)', fontSize: '12px' }}>High Demand: {p.demand}</div>
                </div>
              ))}
              <button onClick={() => setStep(2)} disabled={!targetTrader} style={{ width: '100%', padding: '12px', background: 'var(--gradient-creme)', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>Proceed to Verification</button>
            </div>
          )}
          {step === 2 && (
            <div>
              <h3 style={{ marginBottom: '12px' }}>Photo Audit Lock</h3>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} onClick={() => {let p=[...photos]; p[i]=true; setPhotos(p);}} style={{ flex: 1, height: '70px', background: '#060709', border: '1px dashed var(--border-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Camera size={16}/></div>
                ))}
              </div>
              <button onClick={() => setStep(3)} style={{ width: '100%', padding: '12px', background: 'var(--gradient-creme)', border: 'none', borderRadius: '8px', fontWeight: '700' }}>Authorize Debt Handoff</button>
            </div>
          )}
          {step === 3 && <div style={{ textAlign: 'center' }}>🎉 Dynamic Transfer Complete. Balance updated in system ledger.</div>}
        </div>
        <div className="glass-panel">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><HelpCircle size={18}/> Automated Community Arbiter Channels</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '12px 0' }}>Disputes route instantly to peer elected trust networks inside Gikomba market loops.</p>
        </div>
      </div>
    </div>
  );
}
