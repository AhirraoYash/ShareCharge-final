import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { fetchAllStations, fetchStationsByPincode } from '../auth/station';
import ChargingProcess from './ChargingProcess';
import StationDetails from './StationDetails';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Component to handle map events and updates
const MapController = ({ selectedStation, stations }) => {
  const map = useMap();
  
  useEffect(() => {
    if (selectedStation) {
      map.setView(
        [selectedStation.latitude, selectedStation.longitude],
        16,
        { animate: true, duration: 1 }
      );
    } else if (stations && stations.length > 0) {
      const bounds = L.latLngBounds(stations.map(station => [station.latitude, station.longitude]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [selectedStation, stations, map]);

  return null;
};

const ChargingMap = () => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStation, setSelectedStation] = useState(null);
  const [pincode, setPincode] = useState('');
  const [searching, setSearching] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showStationsList, setShowStationsList] = useState(true);

  const fetchStations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchAllStations();
      console.log('Fetched stations:', response);
      if (response.success) {
        setStations(response.stations);
      } else {
        setError('Failed to fetch stations');
      }
    } catch (err) {
      console.error('Error fetching stations:', err);
      setError('Error loading stations: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStations();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      setError('Please enter a valid 6-digit pincode');
      return;
    }

    try {
      setSearching(true);
      setError(null);
      const response = await fetchStationsByPincode(pincode);
      if (response.success) {
        setStations(response.stations);
        if (response.stations.length === 0) {
          setError('No stations found in this area');
        }
      } else {
        setError('Failed to fetch stations for this pincode');
      }
    } catch (err) {
      console.error('Error searching stations:', err);
      setError('Error searching stations: ' + (err.message || 'Unknown error'));
    } finally {
      setSearching(false);
    }
  };

  const handleReset = () => {
    setPincode('');
    fetchStations();
  };

  const handleStationClick = (station) => {
    console.log('Selected station:', station);
    setSelectedStation(station);
    setShowDetails(true);
  };

  const handleStationCardClick = (station) => {
    console.log('Selected station from card:', station);
    setSelectedStation(station);
    setShowDetails(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="relative h-[calc(100vh-64px)]">
      {/* Map Container */}
      <div className="absolute inset-0 border-4 border-white rounded-lg shadow-lg overflow-hidden">
        <MapContainer
          center={[18.5204, 73.8567]}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          className="rounded-lg"
        >
          <MapController selectedStation={selectedStation} stations={stations} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {stations.map(station => (
            <Marker 
              key={station._id} 
              position={[station.latitude, station.longitude]}
              eventHandlers={{
                click: () => handleStationClick(station)
              }}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold text-lg">{station?.stationName || station?.name || 'Station Name'}</h3>
                  <p className="text-sm text-gray-600 mt-1">{station.location}</p>
                  <p className="text-sm mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      station.status === 'Available' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {station.status}
                    </span>
                  </p>
                  <p className="text-sm mt-2">Chargers: {station.totalChargers}</p>
                  <p className="text-sm font-medium text-green-600">₹{station.pricePerUnit}/kWh</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* UI Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Search Form */}
        <div className="absolute top-4 left-4 pointer-events-auto w-80">
          <form onSubmit={handleSearch} className="bg-white p-4 rounded-lg shadow-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter Pincode"
                className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 placeholder-gray-500"
                maxLength={6}
              />
              <button
                type="submit"
                disabled={searching || pincode.length !== 6}
                className={`px-4 py-2 rounded-lg text-white ${
                  searching || pincode.length !== 6
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {searching ? '...' : 'Search'}
              </button>
            </div>
            {pincode && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 w-full px-4 py-2 rounded-lg text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Show All Stations
              </button>
            )}
          </form>

          {error && (
            <div className="mt-2 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {/* Station Cards */}
        <div className="absolute top-32 left-4 pointer-events-auto w-80">
          <div className={`space-y-3 transition-opacity duration-300 ${
            showStationsList ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}>
            <div className="max-h-[calc(100vh-180px)] overflow-y-auto pr-2">
              {stations.map(station => (
                <div 
                  key={station._id}
                  className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-lg cursor-pointer transform hover:-translate-y-1 mb-3 ${
                    selectedStation?._id === station._id 
                      ? 'border-green-500 bg-green-100 shadow-md' 
                      : 'border-gray-200 hover:border-green-500 bg-white shadow'
                  }`}
                  onClick={() => handleStationCardClick(station)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">{station?.stationName || station?.name || 'Station Name'}</h3>
                      <p className="text-gray-600 text-sm mt-1">{station.location}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      station.status === 'Available' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {station.status}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Chargers Available:</span> {station.totalChargers}
                    </p>
                    <p className="text-sm font-medium text-green-600">
                      Price: ₹{station.pricePerUnit}/kWh
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setShowStationsList(!showStationsList)}
          className="absolute top-4 right-4 pointer-events-auto bg-white text-gray-700 px-4 py-2 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          {showStationsList ? 'Hide List' : 'Show List'}
        </button>
      </div>

      {/* Station Details Modal */}
      {showDetails && selectedStation && (
        <ChargingProcess
          onClose={() => {
            setShowDetails(false);
            setSelectedStation(null);
          }}
          selectedStation={selectedStation}
          stationId={selectedStation._id}
        />
      )}
    </div>
  );
};

export default ChargingMap;