const Booking = require('../models/Booking');
const Event = require('../models/Event');

exports.bookEvent = async (req, res) => {
  const { eventId, seatsBooked } = req.body;
  const event = await Event.findById(eventId);
  if (!event || event.capacity - event.bookedSeats < seatsBooked) {
    return res.status(400).json({ message: 'Not enough seats available' });
  }

  event.bookedSeats += seatsBooked;
  await event.save();

  const booking = await Booking.create({ userId: req.user._id, eventId, seatsBooked });
  res.status(201).json(booking);
};

exports.getUserBookings = async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id }).populate('eventId');
  res.json(bookings);
};
