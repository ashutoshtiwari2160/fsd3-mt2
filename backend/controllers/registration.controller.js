const Registration = require("../models/Registration");
const Event = require("../models/Event");

exports.createRegistration = async (req, res, next) => {
  try {
    const event = await Event.findById(req.body.eventId);
    if (!event) return res.status(404).json({ message: "Selected event does not exist" });

    const registration = await Registration.create(req.body);
    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Student is already registered for this event" });
    }
    next(error);
  }
};

exports.getRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    next(error);
  }
};
