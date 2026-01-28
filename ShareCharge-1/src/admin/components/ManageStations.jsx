import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchAllStations, addStation, deleteStation } from '../../auth/station';

// Fix for default marker icon
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

// Map click handler component
function LocationMarker({ position, setPosition }) {
    useMapEvents({
        click(e) {
            setPosition([e.latlng.lat, e.latlng.lng]);
        },
    });

    return position ? <Marker position={position} /> : null;
}

const ManageStations = () => {
    const [position, setPosition] = useState(null);
    const [stations, setStations] = useState([]);
    const [formData, setFormData] = useState({
        stationName: '',
        address: '',
        pincode: '',
        chargers: [
            {
                type: 'AC',
                power: '',
                price: ''
            }
        ]
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch existing stations
    useEffect(() => {
        fetchStations();
    }, []);

    const fetchStations = async () => {
        try {
            const response = await fetchAllStations();
            if (response.success) {
                setStations(response.stations);
            }
        } catch (err) {
            setError('Failed to fetch stations');
            console.error(err);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleChargerChange = (index, field, value) => {
        setFormData(prev => {
            const newChargers = [...prev.chargers];
            newChargers[index] = {
                ...newChargers[index],
                [field]: value
            };
            return {
                ...prev,
                chargers: newChargers
            };
        });
    };

    const addCharger = () => {
        setFormData(prev => ({
            ...prev,
            chargers: [...prev.chargers, { type: 'AC', power: '', price: '' }]
        }));
    };

    const removeCharger = (index) => {
        if (formData.chargers.length > 1) {
            setFormData(prev => ({
                ...prev,
                chargers: prev.chargers.filter((_, i) => i !== index)
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!position) {
            setError('Please select a location on the map');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const stationData = {
                ...formData,
                latitude: position[0],
                longitude: position[1]
            };

            const response = await addStation(stationData);

            if (response.success) {
                setFormData({
                    stationName: '',
                    address: '',
                    pincode: '',
                    chargers: [{ type: 'AC', power: '', price: '' }]
                });
                setPosition(null);
                fetchStations();
            } else {
                setError(response.message || 'Failed to add station');
            }
        } catch (err) {
            setError(err.message || 'Failed to add station');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteStation = async (stationId) => {
        if (!window.confirm('Are you sure you want to delete this station?')) {
            return;
        }
         
        try {
            const response = await deleteStation(stationId);
            if (response.success) {
                fetchStations();
            } else {
                setError(response.message || 'Failed to delete station');
            }
        } catch (err) {
            setError(err.message || 'Failed to delete station');
            console.error(err);
        }
    };

    return (
        <div className='p-4 text-black'>
            <h1 className="text-2xl font-bold mb-6">Manage Charging Stations</h1>
            
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                {/* Map Section */}
                <div className='relative'>
                    <div className="sticky top-0 h-[600px] border rounded-lg overflow-hidden shadow-md">
                        <MapContainer 
                            center={[18.697877, 73.659095]} 
                            zoom={15} 
                            style={{ height: "100%", width: "100%" }}
                            className="!relative"
                        >
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            />
                            <LocationMarker position={position} setPosition={setPosition} />
                            {stations.map(station => (
                                <Marker 
                                    key={station._id}
                                    position={[station.latitude, station.longitude]}
                                >
                                    <Popup>
                                        <div className="min-w-[200px] max-w-[300px]">
                                            <h3 className="font-semibold text-lg mb-2">{station.stationName}</h3>
                                            <p className="text-sm mb-1">{station.address}</p>
                                            <p className="text-sm mb-1">Pincode: {station.pincode}</p>
                                            <div className="text-sm mb-2">
                                                <p className="font-medium mb-1">Chargers:</p>
                                                {station.chargers?.map((charger, index) => (
                                                    <div key={index} className="pl-2 mb-1">
                                                        <p>Type: {charger.type}</p>
                                                        <p>Power: {charger.power}kW</p>
                                                        <p>Price: ₹{charger.price}/kWh</p>
                                                    </div>
                                                ))}
                                            </div>
                                            <button
                                                onClick={() => handleDeleteStation(station._id)}
                                                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                                            >
                                                Delete Station
                                            </button>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                </div>

                {/* Add Station Form */}
                <div className='h-fit'>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold mb-4">Add New Station</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Station Name</label>
                                <input
                                    type="text"
                                    name="stationName"
                                    value={formData.stationName}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Pincode</label>
                                <input
                                    type="text"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleInputChange}
                                    pattern="[0-9]{6}"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                    required
                                />
                            </div>

                            {/* Chargers Section */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="block text-sm font-medium text-gray-700">Chargers</label>
                                    <button
                                        type="button"
                                        onClick={addCharger}
                                        className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                                    >
                                        Add Charger
                                    </button>
                                </div>

                                {formData.chargers.map((charger, index) => (
                                    <div key={index} className="p-4 border rounded-lg space-y-3">
                                        <div className="flex justify-between items-center">
                                            <h4 className="font-medium">Charger {index + 1}</h4>
                                            {index > 0 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeCharger(index)}
                                                    className="text-red-500 hover:text-red-600 text-sm"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Type</label>
                                                <select
                                                    value={charger.type}
                                                    onChange={(e) => handleChargerChange(index, 'type', e.target.value)}
                                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                                >
                                                    <option value="AC">AC</option>
                                                    <option value="DC">DC</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Power (kW)</label>
                                                <input
                                                    type="number"
                                                    value={charger.power}
                                                    onChange={(e) => handleChargerChange(index, 'power', e.target.value)}
                                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                                    required
                                                    min="0"
                                                    step="0.1"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Price (₹/kWh)</label>
                                                <input
                                                    type="number"
                                                    value={charger.price}
                                                    onChange={(e) => handleChargerChange(index, 'price', e.target.value)}
                                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                                    required
                                                    min="0"
                                                    step="0.01"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {position && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Latitude</label>
                                        <input
                                            type="text"
                                            value={position[0]}
                                            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50"
                                            disabled
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Longitude</label>
                                        <input
                                            type="text"
                                            value={position[1]}
                                            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50"
                                            disabled
                                        />
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
                            >
                                {loading ? 'Adding...' : 'Add Station'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Stations List */}
            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">Existing Stations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {stations.map(station => (
                        <div key={station._id} className="bg-white p-4 rounded-lg shadow-md">
                            <h3 className="font-semibold text-lg">{station.stationName}</h3>
                            <p className="text-gray-600 text-sm mt-1">{station.address}</p>
                            <p className="text-gray-600 text-sm">Pincode: {station.pincode}</p>
                            <div className="mt-2">
                                <p className="font-medium text-sm">Chargers:</p>
                                {station.chargers?.map((charger, index) => (
                                    <div key={index} className="ml-2 mt-1 text-sm text-gray-600">
                                        <p>Type: {charger.type}</p>
                                        <p>Power: {charger.power}kW</p>
                                        <p>Price: ₹{charger.price}/kWh</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 flex justify-end space-x-2">
                                <button
                                    onClick={() => handleDeleteStation(station._id)}
                                    className="px-3 py-1 text-sm text-red-600 hover:text-red-800"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageStations;

<style jsx>{`
    .station-popup .leaflet-popup-content {
        margin: 8px;
        max-height: 300px;
        overflow-y: auto;
    }
    
    .station-popup .leaflet-popup-content-wrapper {
        border-radius: 8px;
    }
    
    .leaflet-container {
        z-index: 0;
    }
    
    .leaflet-popup {
        z-index: 1000;
    }
`}</style> 