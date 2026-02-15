import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/apiConfig';

interface OfficeInfo {
  longitude: number,
  latitude: number,
  name: string,
  description: string
}


function MapResizeHandler() {
  const map = useMap();
  
  useEffect(() => {
    const handleResize = () => {
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [map]);

  return null;
}

export default function OfficeLocations() {
  const [officeList, setOfficeList] = useState<OfficeInfo[]>();

  const bounds: [[number, number], [number, number]] = [
    [41.235, 22.357],
    [44.216, 28.612],
  ];
  useEffect(() => {
    populateOfficeInfo();
  }, []);


  const customIcon = L.icon({
    iconUrl: '/vite.svg',
    iconSize: [32, 32],
    iconAnchor: [16, 32], 
    popupAnchor: [0, -32] 
  });

  return (
    <div className='whole-screen'>
      <MapContainer
        bounds={bounds}
        dragging={true}
        scrollWheelZoom={true}
        className='whole-screen cursor-grab'
      >
        <MapResizeHandler />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {officeList?.map(z => {
          return {
            position: [z.latitude, z.longitude],
            name: z.name,
            description: z.description,
          }
        }).map((loc, idx) => (
          <Marker key={idx} position={loc.position as [number, number]} icon={customIcon}>
            <Popup>
              <strong>{loc.name}</strong>
              <br />
              {loc.description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
  async function populateOfficeInfo() {
    try {
      const response = await fetch(`${API_BASE_URL}/offices/list`, { method: 'POST' });
      if (response.ok) {
        const data = await response.json();
        setOfficeList(data);
      }
    } catch (error) {
      console.error('Error loading office info:', error);
    }

  }
}