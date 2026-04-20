import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, LayersControl } from 'react-leaflet';
import L from 'leaflet';
import { stations } from '../data/mockData';

const { BaseLayer } = LayersControl;

const createCustomIcon = (aqi, status) => {
  const html = `<div class="marker-pin marker-${status}">${aqi}</div>`;
  return L.divIcon({
    className: 'custom-marker',
    html,
    iconSize: [44, 44],
    iconAnchor: [22, 22]
  });
};

export const AirQualityMap = () => {
  // Centro de Chinchiná
  const position = [4.9825, -75.6040];

  return (
    <div className="right-panel">
      <MapContainer center={position} zoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%', zIndex: 1 }}>
        <LayersControl position="topright">
          <BaseLayer name="Mapa Claro (OpenStreetMap)">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </BaseLayer>
          <BaseLayer checked name="Mapa Oscuro (CartoDB)">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
          </BaseLayer>
          <BaseLayer name="Vista Satelital (Esri)">
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          </BaseLayer>
        </LayersControl>

        {stations.map(station => (
          <Marker 
            key={station.id} 
            position={[station.lat, station.lng]} 
            icon={createCustomIcon(station.aqi, station.status)}
          >
            <Popup>
              <div style={{ color: '#0f172a', fontWeight: 'bold' }}>
                {station.name}<br/>
                ICA: <span className={`text-${station.status}`}>{station.aqi}</span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
