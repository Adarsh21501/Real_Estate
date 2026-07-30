import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// State coordinates and boundaries
const stateData = {
  "Andhra Pradesh": {
    center: [15.9129, 79.7400],
    zoom: 7,
    bounds: [[12.6, 76.8], [19.9, 84.8]],
    majorCities: [
      { name: "Visakhapatnam", coords: [17.6868, 83.2185], properties: 45 },
      { name: "Vijayawada", coords: [16.5062, 80.6480], properties: 32 },
      { name: "Guntur", coords: [16.3067, 80.4365], properties: 28 },
      { name: "Nellore", coords: [14.4426, 79.9865], properties: 18 },
      { name: "Kurnool", coords: [15.8281, 78.0373], properties: 15 },
    ]
  },
  "Telangana": {
    center: [17.1232, 79.2088],
    zoom: 7,
    bounds: [[15.8, 77.2], [19.9, 81.8]],
    majorCities: [
      { name: "Hyderabad", coords: [17.3850, 78.4867], properties: 120 },
      { name: "Warangal", coords: [17.9689, 79.5941], properties: 25 },
      { name: "Nizamabad", coords: [18.6725, 78.0941], properties: 18 },
      { name: "Khammam", coords: [17.2473, 80.1514], properties: 12 },
      { name: "Karimnagar", coords: [18.4386, 79.1288], properties: 16 },
    ]
  },
  "Tamilnadu": {
    center: [11.1271, 78.6569],
    zoom: 7,
    bounds: [[8.0, 76.2], [13.5, 80.3]],
    majorCities: [
      { name: "Chennai", coords: [13.0827, 80.2707], properties: 95 },
      { name: "Coimbatore", coords: [11.0168, 76.9558], properties: 42 },
      { name: "Madurai", coords: [9.9252, 78.1198], properties: 35 },
      { name: "Salem", coords: [11.6643, 78.1460], properties: 28 },
      { name: "Trichy", coords: [10.7905, 78.7047], properties: 22 },
    ]
  },
  "Karnataka": {
    center: [15.3173, 75.7139],
    zoom: 7,
    bounds: [[11.5, 74.0], [18.5, 78.6]],
    majorCities: [
      { name: "Bangalore", coords: [12.9716, 77.5946], properties: 150 },
      { name: "Mysore", coords: [12.2958, 76.6394], properties: 38 },
      { name: "Hubli", coords: [15.3647, 75.1240], properties: 25 },
      { name: "Mangalore", coords: [12.9141, 74.8560], properties: 30 },
      { name: "Belgaum", coords: [15.8497, 74.4977], properties: 20 },
    ]
  },
  "Kerala": {
    center: [10.8505, 76.2711],
    zoom: 7,
    bounds: [[8.2, 74.8], [12.8, 77.4]],
    majorCities: [
      { name: "Kochi", coords: [9.9312, 76.2673], properties: 55 },
      { name: "Thiruvananthapuram", coords: [8.5241, 76.9366], properties: 42 },
      { name: "Kozhikode", coords: [11.2588, 75.7804], properties: 28 },
      { name: "Thrissur", coords: [10.5276, 76.2144], properties: 22 },
      { name: "Kollam", coords: [8.8932, 76.6141], properties: 18 },
    ]
  },
  "Maharashtra": {
    center: [19.7515, 75.7139],
    zoom: 6,
    bounds: [[15.6, 72.6], [22.0, 80.9]],
    majorCities: [
      { name: "Mumbai", coords: [19.0760, 72.8777], properties: 200 },
      { name: "Pune", coords: [18.5204, 73.8567], properties: 85 },
      { name: "Nagpur", coords: [21.1458, 79.0882], properties: 45 },
      { name: "Nashik", coords: [19.9975, 73.7898], properties: 35 },
      { name: "Aurangabad", coords: [19.8762, 75.3433], properties: 28 },
    ]
  }
};

// Custom property marker icon
const propertyIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg width="25" height="35" viewBox="0 0 25 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.5 0C5.596 0 0 5.596 0 12.5C0 21.875 12.5 35 12.5 35C12.5 35 25 21.875 25 12.5C25 5.596 19.404 0 12.5 0Z" fill="#3B82F6"/>
      <circle cx="12.5" cy="12.5" r="6" fill="white"/>
      <circle cx="12.5" cy="12.5" r="3" fill="#1E40AF"/>
    </svg>
  `),
  iconSize: [25, 35],
  iconAnchor: [12, 35],
  popupAnchor: [1, -34],
});

// Component to handle map updates
function MapController({ center, zoom, bounds }) {
  const map = useMap();
  
  useEffect(() => {
    if (center && zoom) {
      map.setView(center, zoom);
    }
    if (bounds) {
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [center, zoom, bounds, map]);
  
  return null;
}

function Maps() {
  const [selectedState, setSelectedState] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStateChange = (e) => {
    const state = e.target.value;
    if (state && state !== 'Location') {
      setIsLoading(true);
      setSelectedState(state);
      setTimeout(() => setIsLoading(false), 500); // Simulate loading
    }
  };

  const currentStateData = selectedState ? stateData[selectedState] : null;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Properties by Location</h2>
        
        {/* Location Selector */}
        <div className="flex-1 max-w-md">
          <select 
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            onChange={handleStateChange}
            value={selectedState}
          >
            <option value="">Select Location</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="Telangana">Telangana</option>
            <option value="Tamilnadu">Tamil Nadu</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Kerala">Kerala</option>
            <option value="Maharashtra">Maharashtra</option>
          </select>
        </div>
      </div>

      {/* Map Container */}
      {selectedState ? (
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50 rounded-lg">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-gray-600">Loading {selectedState} map...</p>
              </div>
            </div>
          )}
          
          <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                Properties in {selectedState}
              </h3>
              <div className="text-sm text-gray-600">
                Total: {currentStateData?.majorCities.reduce((sum, city) => sum + city.properties, 0)} properties
              </div>
            </div>
            
            <div className="h-96 rounded-lg overflow-hidden shadow-md">
              <MapContainer
                center={currentStateData?.center || [20.5937, 78.9629]}
                zoom={currentStateData?.zoom || 5}
                className="h-full w-full"
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                
                <MapController 
                  center={currentStateData?.center}
                  zoom={currentStateData?.zoom}
                  bounds={currentStateData?.bounds}
                />
                
                {currentStateData?.majorCities.map((city, index) => (
                  <Marker 
                    key={index} 
                    position={city.coords}
                    icon={propertyIcon}
                  >
                    <Popup className="custom-popup">
                      <div className="p-3 min-w-48">
                        <h3 className="font-bold text-lg text-gray-800 mb-2">{city.name}</h3>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Available Properties:</span>
                            <span className="font-semibold text-blue-600">{city.properties}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">State:</span>
                            <span className="font-medium">{selectedState}</span>
                          </div>
                          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 mt-3">
                            View Properties
                          </button>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
          <div className="text-center">
            <div className="text-6xl text-gray-400 mb-4">🗺️</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Select a Location</h3>
            <p className="text-gray-500">Choose a state from the dropdown to view properties on the map</p>
          </div>
        </div>
      )}

      {/* State Info Panel */}
      {selectedState && currentStateData && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">📍 Selected State</h4>
            <p className="text-blue-700 font-medium">{selectedState}</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h4 className="font-semibold text-green-800 mb-2">🏙️ Major Cities</h4>
            <p className="text-green-700 font-medium">{currentStateData.majorCities.length} cities covered</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-2">🏠 Total Properties</h4>
            <p className="text-purple-700 font-medium">
              {currentStateData.majorCities.reduce((sum, city) => sum + city.properties, 0)} available
            </p>
          </div>
        </div>
      )}

      {/* Cities List */}
      {selectedState && currentStateData && (
        <div className="mt-6 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Major Cities in {selectedState}</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentStateData.majorCities.map((city, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">{city.name}</h4>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {city.properties} properties
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Lat: {city.coords[0].toFixed(4)}, Lng: {city.coords[1].toFixed(4)}
                  </p>
                  <button className="w-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded transition-colors duration-200">
                    Explore {city.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Maps;