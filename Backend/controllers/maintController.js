const db = require('../config/db');

exports.getAllMaintenance = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM maintaince');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMaintenance = async (req, res) => {
  try {
    const { RequestID, AssetID, Issue, Priority, Status } = req.body;
    await db.query('INSERT INTO maintaince (RequestID, AssetID, Issue, Priority, Status) VALUES (?, ?, ?, ?, ?)',
      [RequestID, AssetID, Issue, Priority, Status || 'Pending']);
    res.status(201).json({ message: 'Maintenance request created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateMaintenance = async (req, res) => {
  try {
    const { Status } = req.body;
    const { id } = req.params;
    await db.query('UPDATE maintaince SET Status = ? WHERE RequestID = ?', [Status, id]);
    res.json({ message: 'Maintenance request updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
