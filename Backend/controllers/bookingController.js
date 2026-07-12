const db = require('../config/db');

exports.getAllBookings = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM bookings');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBooking = async (req, res) => {
  try {
    const { BookingID, Resource, Department, BookedBy, Date, Slot } = req.body;
    await db.query('INSERT INTO bookings (BookingID, Resource, Department, BookedBy, Date, Slot) VALUES (?, ?, ?, ?, ?, ?)',
      [BookingID, Resource, Department, BookedBy, Date, Slot]);
    res.status(201).json({ message: 'Booking created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM bookings WHERE BookingID = ?', [id]);
    res.json({ message: 'Booking cancelled' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
