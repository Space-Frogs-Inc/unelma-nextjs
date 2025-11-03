'use client';

import { GoogleMap, Marker } from '@react-google-maps/api';

const defaultMapContainerStyle = {
  width: '100%',
  height: '100vh',
  borderRadius: '15px 0px 0px 15px',
};

const defaultMapCenter = {
  lat: 40,
  lng: 25,
};

const defaultMapZoom = 2.5;

const defaultMapOptions = {
  zoomControl: true,
  tilt: 0,
  gestureHandling: 'auto',
  mapTypeId: 'roadmap',
};

const locations = [
  { name: 'Tallinn, Estonia', position: { lat: 59.437, lng: 24.7536 } },
  { name: 'Espoo, Finland', position: { lat: 60.2055, lng: 24.6559 } },
  { name: 'Colorado, USA', position: { lat: 39.5501, lng: -105.7821 } },
  { name: 'Chitwan, Nepal', position: { lat: 27.5291, lng: 84.3542 } },
];

export const MapComponent = () => {
  return (
    <div className="w-full">
      <GoogleMap
        mapContainerStyle={defaultMapContainerStyle}
        center={defaultMapCenter}
        zoom={defaultMapZoom}
        options={defaultMapOptions}
      >
        {locations.map(loc => (
          <Marker key={loc.name} position={loc.position} title={loc.name} />
        ))}
      </GoogleMap>
    </div>
  );
};
