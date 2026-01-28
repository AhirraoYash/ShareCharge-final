const mongoose = require('mongoose');

const stationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  pincode: {
    type: String,
    required: true,
    trim: true,
    match: [/^\d{6}$/, 'Please enter a valid 6-digit pincode']
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  totalSlots: {
    type: Number,
    required: true,
    min: [1, 'At least one charging slot is required']
  },
  availableSlots: {
    type: Number,
    min: 0
  },
  pricePerHour: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  status: {
    type: String,
    enum: ['active', 'maintenance', 'inactive'],
    default: 'active'
  },
  amenities: [{
    type: String,
    enum: ['parking', 'restroom', 'cafe', 'wifi', 'waiting_area']
  }],
  operatingHours: {
    open: {
      type: String,
      default: '00:00'
    },
    close: {
      type: String,
      default: '23:59'
    },
    is24Hours: {
      type: Boolean,
      default: true
    }
  },
  connectorTypes: [{
    type: String,
    enum: ['Type1', 'Type2', 'CHAdeMO', 'CCS', 'Tesla']
  }],
  powerOutput: {
    type: Number, // in kW
    required: true
  },
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  images: [{
    type: String, // URLs to station images
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Create a 2dsphere index for geospatial queries
stationSchema.index({ location: '2dsphere' });

// Update the updatedAt timestamp before saving
stationSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Method to find stations near a given pincode
stationSchema.statics.findNearbyStations = async function(pincode, maxDistance = 10000) {
  // First, find the coordinates for the given pincode
  // This would require integration with a geocoding service
  // For now, we'll assume we have the coordinates
  
  // Then find stations within the maxDistance (in meters)
  return this.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [/* longitude, latitude */] // To be implemented with geocoding
        },
        $maxDistance: maxDistance
      }
    }
  });
};

// Virtual for station URL
stationSchema.virtual('url').get(function() {
  return `/stations/${this._id}`;
});

const Station = mongoose.model('Station', stationSchema);

module.exports = Station; 