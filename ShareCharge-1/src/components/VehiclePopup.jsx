import { useState, useEffect } from "react";
import { X } from "lucide-react";
import vehicleBg from "../assets/animated-vehicle-bg.gif";
import { fetchUserVehicles, addUserVehicle, deleteUserVehicle } from "../auth/vehicle";

const VehiclePopup = ({ onClose, closeSidebar }) => {
  const [vehicles, setVehicles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    numberPlate: "",
    type: "",
    batteryCapacityKWH: ""
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  // Fetch vehicles on component mount
  useEffect(() => {
    const loadVehicles = async () => {
      try {
        setLoading(true);
        const response = await fetchUserVehicles();
        setVehicles(response.vehicles || []);
      } catch (err) {
        setError("Failed to load vehicles. Please try again.");
        console.error("Error loading vehicles:", err);
      } finally {
        setLoading(false);
      }
    };
    loadVehicles();
  }, []);

  const makes = [
    "Tata.Ev", "Hyundai.Ev", "Tesla", "Volkswagen", "Ford", "BMW",
    "Kia", "Nissan", "Mercedes", "Audi", "MG", "Volvo", "Jaguar", "Porsche",
    "Mahindra", "BYD",
  ];

  const models = {
    "Tata.Ev": ["Tata Nexon EV", "Tata Tigor EV", "Tata Tiago EV"],
    "Hyundai.Ev": ["Hyundai Kona Electric", "Hyundai Ioniq 5", "Hyundai Ioniq 6"],
    "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
    "Volkswagen": ["ID.3", "ID.4", "ID. Buzz"],
    "Ford": ["Mustang Mach-E", "Ford F-150 Lightning", "Ford Escape PHEV"],
    "BMW": ["BMW i4", "BMW iX3", "BMW iX"],
    "Kia": ["Kia EV6", "Kia Niro EV", "Kia Soul EV"],
    "Nissan": ["Nissan Leaf", "Nissan Ariya"],
    "Mercedes": ["Mercedes EQC", "Mercedes EQS", "Mercedes EQA"],
    "Audi": ["Audi e-tron", "Audi e-tron GT", "Audi Q4 e-tron"],
    "MG": ["MG ZS EV", "MG Hector EV"],
    "Volvo": ["Volvo XC40 Recharge", "Volvo C40 Recharge"],
    "Jaguar": ["Jaguar I-Pace"],
    "Porsche": ["Porsche Taycan", "Porsche Taycan Cross Turismo"],
    "Mahindra": ["Mahindra e2o Plus", "Mahindra XUV400"],
    "BYD": ["BYD Tang EV", "BYD Atto 3"],
  };

  const addVehicle = async () => {
    // Basic validation
    if (!formData.brand || !formData.model || !formData.numberPlate || !formData.type || !formData.batteryCapacityKWH) {
      setError("Please fill in all fields.");
      return;
    }

    // Validate number plate format (you can adjust the regex pattern as needed)
    const numberPlateRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;
    if (!numberPlateRegex.test(formData.numberPlate.toUpperCase())) {
      setError("Please enter a valid number plate format (e.g., MH02AB1234)");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Convert number plate to uppercase
      const vehicleData = {
        ...formData,
        numberPlate: formData.numberPlate.toUpperCase()
      };
        console.log(vehicleData,"Vehicle Data in vehcile popusp ")
      const response = await addUserVehicle(vehicleData);
      
      if (response.vehicle) {
        setVehicles([...vehicles, response.vehicle]);
        setFormData({ brand: "", model: "", numberPlate: "", type: "", batteryCapacityKWH: "" });
        setShowForm(false);
        setSelectedVehicle(null);
      } else {
        setError("Failed to add vehicle. Please try again.");
      }
    } catch (err) {
      console.error('Error details:', err.response?.data || err.message);
      if (err.response?.status === 401) {
        setError("Please log in to add a vehicle.");
      } else if (err.response?.status === 400) {
        setError(err.response.data.message || "Invalid vehicle data.");
      } else if (err.response?.data?.message?.includes('duplicate')) {
        setError("This number plate is already registered.");
      } else {
        setError("Failed to add vehicle. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVehicle = async (vehicleId) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await deleteUserVehicle(vehicleId);
      
      if (response.success) {
        setVehicles(vehicles.filter(v => v._id !== vehicleId));
        setSelectedVehicle(null);
      } else {
        setError(response.message || "Failed to delete vehicle");
      }
    } catch (err) {
      console.error("Error deleting vehicle:", err);
      setError(err.message || "Failed to delete vehicle. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleMakeSelect = (make) => {
    setFormData({ ...formData, brand: make, model: "" });
    setDropdownOpen(false);
    setModelDropdownOpen(false);
  };

  const handleModelSelect = (model) => {
    setFormData({ ...formData, model });
    setModelDropdownOpen(false);
  };

  const handleOpenPopup = () => {
    closeSidebar();
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-lg flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-lg flex items-center justify-center px-4">
      <div className="bg-white text-gray-800 w-full max-w-lg rounded-2xl shadow-lg p-6 relative overflow-y-auto max-h-[90vh] transform transition-all duration-500 ease-in-out scale-95 hover:scale-100 shadow-2xl hover:shadow-3xl backdrop-blur-lg bg-opacity-40">
        <button
          onClick={() => {
            onClose();
            closeSidebar();
          }}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-600 transition-all duration-300 transform hover:rotate-45"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-semibold text-center mb-6 text-[#32CD32] transform transition-all duration-500 hover:scale-105">
          My Vehicles
        </h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            {error}
            <button
              className="absolute top-0 right-0 px-4 py-3"
              onClick={() => setError(null)}
            >
              <span className="text-red-500 font-semibold">×</span>
            </button>
          </div>
        )}

        {!showForm && vehicles.length === 0 && (
          <div className="text-center space-y-4">
            <p className="text-gray-500">No vehicle added yet!</p>
            <button
              onClick={() => {
                setShowForm(true);
                handleOpenPopup();
              }}
              className="px-6 py-2 bg-[#32CD32] text-white rounded-lg hover:bg-green-700 transition-transform duration-300 transform hover:scale-105"
            >
              Add Vehicle
            </button>
          </div>
        )}

        {!showForm && vehicles.length > 0 && (
          <div className="space-y-3">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle._id}
                className="w-full p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-transform duration-300 transform hover:scale-105"
              >
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="flex-1 text-left"
                  >
                    <span><strong>{vehicle.brand}</strong> - {vehicle.model}</span>
                  </button>
                  <button
                    onClick={() => handleDeleteVehicle(vehicle._id)}
                    className="text-red-500 hover:text-red-700 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                setShowForm(true);
                handleOpenPopup();
              }}
              className="w-full mt-4 px-4 py-2 bg-[#32CD32] text-white rounded-lg hover:bg-green-700 transition-transform duration-300 transform hover:scale-105"
            >
              Add Another Vehicle
            </button>
          </div>
        )}

        {selectedVehicle && !showForm && (
          <div className="mt-6 border-t pt-4">
            <h3 className="text-xl font-bold text-gray-700 mb-3">Vehicle Info</h3>
            <p><strong>Brand:</strong> {selectedVehicle.brand}</p>
            <p><strong>Model:</strong> {selectedVehicle.model}</p>
            <p><strong>Number Plate:</strong> {selectedVehicle.numberPlate}</p>
            <p><strong>Type:</strong> {selectedVehicle.type}</p>
            <p><strong>Battery Capacity:</strong> {selectedVehicle.batteryCapacityKWH} kWh</p>
            <div className="flex space-x-4 mt-4">
              <button
                onClick={() => setSelectedVehicle(null)}
                className="text-blue-600 underline transition-all duration-300 transform hover:scale-105"
              >
                Back to List
              </button>
              <button
                onClick={() => handleDeleteVehicle(selectedVehicle._id)}
                className="text-red-600 underline transition-all duration-300 transform hover:scale-105"
              >
                Delete Vehicle
              </button>
            </div>
          </div>
        )}

        {showForm && (
          <div className="mt-6 border-t pt-4">
            <h3 className="text-xl font-bold text-gray-700 mb-3">Add Vehicle</h3>

            {/* Vehicle Make Dropdown */}
            <div className="mb-6 relative">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">Choose Vehicle Make</label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full p-3 border rounded-md mb-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#32CD32] cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-lg"
                placeholder="Select Make"
              />
              {dropdownOpen && (
                <div className="absolute left-0 right-0 bg-white border mt-1 rounded-lg max-h-64 overflow-y-auto z-10 shadow-xl transition-all duration-300 transform scale-95 hover:scale-100">
                  {makes
                    .filter((make) => make.toLowerCase().includes(formData.brand.toLowerCase()))
                    .map((make) => (
                      <div
                        key={make}
                        onClick={() => handleMakeSelect(make)}
                        className={`cursor-pointer p-4 text-lg text-center font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                          formData.brand === make
                            ? "bg-[#32CD32] text-white shadow-xl ring-2 ring-green-300"
                            : "bg-white text-gray-800 hover:bg-green-50"
                        }`}
                      >
                        {make}
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Vehicle Model Dropdown */}
            <div className="mb-6 relative">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">Choose Vehicle Model</label>
              <input
                type="text"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
                className="w-full p-3 border rounded-md mb-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#32CD32] cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-lg"
                placeholder="Select Model"
              />
              {modelDropdownOpen && formData.brand && (
                <div className="absolute left-0 right-0 bg-white border mt-1 rounded-lg max-h-64 overflow-y-auto z-10 shadow-xl transition-all duration-300 transform scale-95 hover:scale-100">
                  {models[formData.brand]
                    .filter((model) => model.toLowerCase().includes(formData.model.toLowerCase()))
                    .map((model) => (
                      <div
                        key={model}
                        onClick={() => handleModelSelect(model)}
                        className={`cursor-pointer p-4 text-lg text-center font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                          formData.model === model
                            ? "bg-[#32CD32] text-white shadow-xl ring-2 ring-green-300"
                            : "bg-white text-gray-800 hover:bg-green-50"
                        }`}
                      >
                        {model}
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Number Plate */}
            <input
              type="text"
              placeholder="Vehicle Number Plate"
              value={formData.numberPlate}
              onChange={(e) => setFormData({ ...formData, numberPlate: e.target.value })}
              className="w-full p-3 border rounded-md mb-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#32CD32] transition-all duration-300 transform hover:scale-105 shadow-lg"
            />

            {/* Vehicle Type Radio Buttons */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">Select Vehicle Type</label>
              <div className="flex space-x-6">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="bike"
                    checked={formData.type === "bike"}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="text-green-600"
                  />
                  <span className="text-gray-700 font-medium">Bike</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="car"
                    checked={formData.type === "car"}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="text-green-600"
                  />
                  <span className="text-gray-700 font-medium">Car</span>
                </label>
              </div>
            </div>

            {/* Battery Capacity Input */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">Battery Capacity (kWh)</label>
              <input
                type="number"
                placeholder="Enter battery capacity"
                value={formData.batteryCapacityKWH}
                onChange={(e) => setFormData({ ...formData, batteryCapacityKWH: parseFloat(e.target.value) })}
                className="w-full p-3 border rounded-md mb-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#32CD32] transition-all duration-300 transform hover:scale-105 shadow-lg"
                min="0"
                step="0.1"
              />
            </div>

            <div className="flex space-x-4">
              <button
                onClick={addVehicle}
                disabled={loading}
                className="flex-1 bg-[#32CD32] text-white py-2 rounded-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Adding..." : "Add Vehicle"}
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setError(null);
                }}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-all duration-300 transform hover:scale-105"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehiclePopup;
