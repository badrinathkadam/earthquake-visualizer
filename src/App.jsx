import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon paths for Vite bundling
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

export default function App() {
  const center = [20, 0]; // latitude, longitude
  return (
    <div className="app-root">
      <header style={{ padding: "0.5rem 1rem", background: "#0b3d91", color: "white" }}>
        <h1 style={{ margin: 0, fontSize: "1rem" }}>Earthquake Visualizer — Demo Map</h1>
      </header>

      {/* map container must have explicit height */}
      <main className="map-container">
        <MapContainer center={center} zoom={2} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={center}>
            <Popup>Center marker</Popup>
          </Marker>
        </MapContainer>
      </main>
    </div>
  );
}
