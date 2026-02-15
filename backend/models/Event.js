const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    eventName: {
      type: String,
      required: true,
      index: true
    },
    organizer: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true,
      index: true
    },
    date: {
      type: Date,
      required: true,
      index: true
    },
    description: {
      type: String
    },
    capacity: {
      type: Number,
      required: true
    },
    availableSeats: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      index: true
    },
    tags: [String]
  },
  { timestamps: true }
);

// 🔥 Text Index for Search
eventSchema.index({
  eventName: "text",
  description: "text",
  location: "text"
});

module.exports = mongoose.model("Event", eventSchema);