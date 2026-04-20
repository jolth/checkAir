import React from 'react';
import { Activity, Wind } from 'lucide-react';
import { TrendChart } from './TrendChart';
import { stations } from '../data/mockData';

export const DashboardPanel = () => {
  const activeStations = stations.length;
  const cleanAirStations = stations.filter(s => s.status === 'good').length;

  return (
    <div className="left-panel">
      <div className="dashboard-header">
        <Wind size={32} color="#60a5fa" />
        <h1>checkAir - Chinchiná</h1>
      </div>

      <div className="glass-card stat-grid">
        <div className="stat-item">
          <span className="stat-label">Estaciones Activas</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity color="#3b82f6" size={24} />
            <span className="stat-value">{activeStations}</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-label">Aire Limpio (Bueno)</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Wind color="#10b981" size={24} />
            <span className="stat-value text-good">{cleanAirStations}</span>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <TrendChart />
      </div>
      
      <div className="glass-card">
        <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Leyenda ICA</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><span className="marker-pin marker-good" style={{width: 24, height: 24, fontSize: '0.8rem'}}></span> Bueno (0-50)</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><span className="marker-pin marker-moderate" style={{width: 24, height: 24, fontSize: '0.8rem'}}></span> Moderado (51-100)</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><span className="marker-pin marker-unhealthy" style={{width: 24, height: 24, fontSize: '0.8rem'}}></span> Perjudicial (101-150)</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><span className="marker-pin marker-hazardous" style={{width: 24, height: 24, fontSize: '0.8rem'}}></span> Peligroso (151+)</div>
        </div>
      </div>
    </div>
  );
};
