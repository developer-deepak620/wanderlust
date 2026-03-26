// Swap GeoJSON [lon, lat] -> Leaflet [lat, lon]
const latLon = [coordinates[1], coordinates[0]];

// Map initialize
var map = L.map('map').setView(latLon, 13);

// Tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Marker
L.marker(latLon).addTo(map)
    .bindPopup(markerLocation)
    .openPopup();