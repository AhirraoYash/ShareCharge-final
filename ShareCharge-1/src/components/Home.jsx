import React from "react";
import HomeSlider from "../components/HomeSlider";
import ChargingMap from "../components/ChargingMap";

const HomePage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="w-full">
        <HomeSlider />
      </section>
      
      {/* Map Section */}
      <section className="container mx-auto my-10 px-4">
        {/* Section Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            <span className="relative z-10 bg-white/80 backdrop-blur-sm py-2 px-6 rounded-lg shadow-md inline-block">
              Nearby Charging Stations
            </span>
          </h2>
        </div>

        {/* Map Container */}
        <div className="mx-auto h-30">
          <div className="bg-white rounded-xl overflow-hidden shadow-xl">
            <ChargingMap />
          </div>
        </div>

        {/* Station List Section - Optional */}
        <div className="max-w-5xl mx-auto mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Add station cards here if needed */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
