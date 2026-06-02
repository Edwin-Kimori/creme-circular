import React, { useState, useEffect } from 'react';
import { Radio, Zap, CheckCircle } from 'lucide-react';

export default function TraderDashboard() {
  const [saleAmount, setSaleAmount] = useState('3000');
  const [stkStatus, setStkStatus] = useState('idle');
  const [trafficCount, setTrafficCount] = useState(42);

  useEffect(() => {
    const interval = setInterval(() => { setTrafficCount(prev => prev + Math.floor(Math.random() * 5) - 2); }, 4000);
    return () => clearInterval(interval);
  }, []);

  const triggerStkSimulation = (e) => {
    e.preventDefault();
    if (!saleAmount || isNaN(saleAmount)) return;
    setStkStatus('sending');
    setTimeout(() => { setStkStatus('complete'); }, 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Terminal Hub Overview</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Live last-mile operations monitoring for Gikomba Cluster Stall B-12.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Live Traffic Meter</span>
            <span style={{ color: 'var(--mpesa-emerald)', background: 'var(--mpesa-dim)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span className="pulse-ring" style={{ width: '6px', height: '6px', backgroundColor: 'var(--mpesa-emerald)', borderRadius: '50%' }}></span> Pulse Active
            </span>
          </div>
          <div style={{ margin: '24px 0' }}>
            <h1 style={{ fontSize: '54px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{trafficCount}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Unique buyer views tracked near your coordinate pin</p>
          </div>
        </div>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Active Bale Credit Allocation</span>
            <span style={{ color: 'var(--creme-gold)', fontSize: '13px' }}>UK Sourced - Kids Cotton</span>
          </div>
          <div style={{ margin: '16px 0' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Outstanding Balance</span>
            <h2 style={{ fontSize: '32px', margin: '2px 0 12px 0', fontFamily: 'var(--font-display)' }}>KSh 16,500 <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>/ 55,000</span></h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
              <span style={{ color: 'var(--mpesa-emerald)' }}>Cleared: 70%</span>
              <span style={{ color: 'var(--text-secondary)' }}>Rebate Threshold: 80%</span>
            </div>
            <div style={{ height: '8px', width: '100%', background: '#161b22', borderRadius: '4px', position: 'relative' }}>
              <div style={{ height: '100%', width: '70%', background: 'var(--mpesa-emerald)', borderRadius: '4px' }}></div>
            </div>
          </div>
        </div>
      </div>
      <div className="glass-panel">
        <h3 style={{ fontSize: '20px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={20} color="#10b981" /> M-Pesa Split Engine Simulator</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          <form onSubmit={triggerStkSimulation} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <input type="number" value={saleAmount} onChange={(e) => setSaleAmount(e.target.value)} disabled={stkStatus === 'sending'} style={{ width: '100%', padding: '12px 16px', background: '#060709', border: '1px solid var(--border-glass)', borderRadius: '8px', color: '#fff' }} />
            <button type="submit" style={{ padding: '14px', background: 'var(--gradient-creme)', color: '#000', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>Trigger Sale App Split</button>
          </form>
          <div>
            {stkStatus === 'complete' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ color: 'var(--mpesa-emerald)', fontWeight: '600' }}><CheckCircle size={16} /> Settlement Dispersed</div>
                <div style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '12px', borderRadius: '8px' }}>70% Importer Recovery Pool: KSh {parseFloat(saleAmount) * 0.7}</div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>30% Local Pocket Cash: KSh {parseFloat(saleAmount) * 0.3}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
