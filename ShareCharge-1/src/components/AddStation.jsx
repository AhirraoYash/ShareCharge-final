import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { addStation } from '../auth/station';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});



function LocationMarker({ setPosition }) {
    useMapEvents({
        click(e) {
            setPosition([e.latlng.lat, e.latlng.lng]);
        },
    });
    return null;
}

const AddStation = () => {
    const [position, setPosition] = useState(null);
    const [formData, setFormData] = useState({
        stationName: '',
        address: '',
        pincode: '',
        price: '',
        slots: {
            '1': false, '2': false, '3': false, '4': false,
            '5': false, '6': false, '7': false, '8': false,
            '9': false, '10': false, '11': false, '12': false,
            '13': false, '14': false, '15': false, '16': false,
            '17': false, '18': false, '19': false, '20': false,
            '21': false, '22': false, '23': false, '24': false
        }
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!position) {
            alert('Please select a location on the map');
            return;
        }

        try {
            const stationData = {
                ...formData,
                latitude: position[0],
                longitude: position[1]
            };
            
            const response = await addStation(stationData);
            alert('Station added successfully!');
            // Reset form
            setFormData({
                stationName: '',
                address: '',
                pincode: '',
                price: '',
                slots: {
                    '1': false, '2': false, '3': false, '4': false,
                    '5': false, '6': false, '7': false, '8': false,
                    '9': false, '10': false, '11': false, '12': false,
                    '13': false, '14': false, '15': false, '16': false,
                    '17': false, '18': false, '19': false, '20': false,
                    '21': false, '22': false, '23': false, '24': false
                }
            });
            setPosition(null);
        } catch (error) {
            alert('Error adding station: ' + error.message);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Left side - Form */}
            <div className="w-1/2 p-6 overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6">Add New Charging Station</h2>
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

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price per Hour (₹)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleInputChange}
                            min="0"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                            required
                        />
                    </div>

                    {position && (
                        <div className="space-y-2">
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
                        className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                        Add Station
                    </button>
                </form>
            </div>

            {/* Right side - Map */}
            <div className="w-1/2">
                <MapContainer
                    center={[20.5937, 78.9629]} // Center of India
                    zoom={5}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationMarker setPosition={setPosition} />
                    {position && <Marker position={position} />}
                </MapContainer>
            </div>
        </div>
    );
};

export default AddStation; 