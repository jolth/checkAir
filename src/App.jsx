import React from 'react';
import { DashboardPanel } from './components/DashboardPanel';
import { AirQualityMap } from './components/AirQualityMap';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <DashboardPanel />
      <AirQualityMap />
    </div>
  );
}

export default App;
