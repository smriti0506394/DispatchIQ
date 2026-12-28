
const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: true
    },

    estimatedETA: {
      type: Number,
      required: true
    },

    distance: {
      type: Number,
      required: true
    },

    score: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: ["assigned", "accepted", "rejected", "completed"],
      default: "assigned"
    },

    assignedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const Assignment = mongoose.model("Assignment", assignmentSchema);

module.exports = Assignment;
