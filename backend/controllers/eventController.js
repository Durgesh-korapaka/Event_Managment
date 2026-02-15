const Event = require("../models/Event");

// 🎉 Create Event (for testing or admin)
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      ...req.body,
      availableSeats: req.body.capacity
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Error creating event" });
  }
};

// 🎉 Get All Events (with pagination + search + filters)
exports.getEvents = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      location,
      category,
      startDate,
      endDate
    } = req.query;

    const query = {};

    // 🔎 Text Search
    if (search) {
      query.$text = { $search: search };
    }

    // 📍 Location Filter
    if (location) {
      query.location = location;
    }

    // 🏷 Category Filter
    if (category) {
      query.category = category;
    }

    // 📅 Date Range Filter
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const events = await Event.find(query)
      .sort({ date: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Event.countDocuments(query);

    res.json({
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      events
    });

  } catch (error) {
    res.status(500).json({ message: "Error fetching events" });
  }
};

// 🎉 Get Single Event
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Error fetching event" });
  }
};