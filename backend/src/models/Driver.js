
const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      unique: true
    },

    vehicleType: {
      type: String,
      enum: ["bike", "car", "van", "truck"],
      required: true
    },

    vehicleNumber: {
      type: String,
      required: true,
      unique: true
    },

    currentLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number],
        default: [0, 0]
      }
    },

    status: {
      type: String,
      enum: ["available", "busy", "offline"],
      default: "offline"
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

driverSchema.index({ currentLocation: "2dsphere" });

const Driver = mongoose.model("Driver", driverSchema);

module.exports = Driver;
