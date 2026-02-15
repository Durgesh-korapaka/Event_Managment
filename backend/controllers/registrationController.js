const Registration = require("../models/Registration");
const Event = require("../models/Event");

// 🎟 Register for Event
exports.registerForEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableSeats <= 0) {
      return res.status(400).json({ message: "No seats available" });
    }

    // Create registration
    await Registration.create({ userId, eventId });

    // Decrease seat count safely
    event.availableSeats -= 1;
    await event.save();

    res.json({ message: "Registered successfully" });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Already registered" });
    }

    res.status(500).json({ message: "Registration failed" });
  }
};

// ❌ Cancel Registration
exports.cancelRegistration = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;

    const registration = await Registration.findOneAndDelete({
      userId,
      eventId
    });

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    // Increase seat back
    await Event.findByIdAndUpdate(eventId, {
      $inc: { availableSeats: 1 }
    });

    res.json({ message: "Registration cancelled" });

  } catch (error) {
    res.status(500).json({ message: "Cancel failed" });
  }
};

// 📋 My Registrations (Dashboard)
exports.getMyRegistrations = async (req, res) => {
  try {
    const userId = req.user.id;

    const registrations = await Registration.find({ userId })
      .populate("eventId")
      .sort({ createdAt: -1 });

    res.json(registrations);

  } catch (error) {
    res.status(500).json({ message: "Error fetching registrations" });
  }
};