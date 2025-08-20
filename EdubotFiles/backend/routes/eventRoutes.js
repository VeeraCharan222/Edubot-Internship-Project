const express = require('express');
const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventsByCategory, // ✅ Import the new controller
} = require('../controllers/eventController');

const protect = require('../middlewares/authMiddleware');
const roleCheck = require('../middlewares/roleMiddleware');

const router = express.Router();

// 🔹 Route to fetch events by category
router.get('/category/:category', getEventsByCategory); // ✅ Add this before route with '/:id'

// 🔹 Default route for all events or creating an event
router.route('/')
  .get(getEvents)
  .post(protect, roleCheck('organizer'), createEvent);

// 🔹 Routes to fetch, update, or delete an event by ID
router.route('/:id')
  .get(getEventById)
  .put(protect, roleCheck('organizer'), updateEvent)
  .delete(protect, roleCheck('organizer'), deleteEvent);

module.exports = router;

