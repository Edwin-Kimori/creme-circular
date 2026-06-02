import React, { useState } from 'react';
import { Ship, DollarSign } from 'lucide-react';

export default function ImporterConsole() {
  const [cost, setCost] = useState(42000);
  const [qty, setQty] = useState(50);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Importer Control Console</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Track UK container freight assets and wholesale credit allocations.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        <div className="glass-panel">
          <h4><Ship size={18} color="var(--creme-gold)" /> Container Unit Costs</h4>
          <div style={{ marginTop: '14px' }}>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>FCL Sourcing Cost per Bale (KSh)</label>
            <input type="number" value={cost} onChange={(e) => setCost(e.target.value)} style={{ width: '100%', padding: '8px', background: '#060709', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
          </div>
        </div>
        <div className="glass-panel" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #020617 100%)' }}>
          <h4><DollarSign size={18} color="var(--mpesa-emerald)" /> Dynamic Matrix Pipeline</h4>
          <h1 style={{ fontSize: '36px', color: 'var(--mpesa-emerald)', marginTop: '14px', fontFamily: 'var(--font-display)' }}>KSh {(qty * 55000 - qty * cost).toLocaleString()}</h1>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Projected Container Yield Margin Balance</span>
        </div>
      </div>
    </div>
  );
}
