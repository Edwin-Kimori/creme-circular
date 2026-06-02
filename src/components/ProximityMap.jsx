import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

export default function ProximityMap() {
  const marketStalls = [
    { id: 'A', name: 'Stall A: Mama Alice', x: '35%', y: '45%', tag: 'CCR' },
    { id: 'B', name: 'Stall B: Kamau Wear', x: '65%', y: '30%', tag: 'Mens Mixed' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Proximity Market Map Matrix</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Live geofencing cluster tracking active Creme grade inventory placements.</p>
      </div>
      <div className="glass-panel" style={{ height: '450px', position: 'relative', background: '#05070a linear-gradient(rgba(214,175,55,0.02) 1px, transparent 1px)', backgroundSize: '25px 25px' }}>
        {marketStalls.map(s => (
          <div key={s.id} style={{ position: 'absolute', left: s.x, top: s.y, transform: 'translate(-50%, -50%)', cursor: 'pointer' }}>
            <div style={{ background: 'var(--gradient-creme)', padding: '8px', borderRadius: '50%', color: '#000' }}><MapPin size={18}/></div>
            <div style={{ fontSize: '11px', background: '#12161c', padding: '2px 6px', marginTop: '4px', border: '1px solid var(--border-glass)' }}>{s.tag}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
