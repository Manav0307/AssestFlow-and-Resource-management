const db = require('../config/db');

exports.getAllEmployees = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Employees');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const { EmployeeID, Name, Department, Role, Email } = req.body;
    await db.query('INSERT INTO Employees (EmployeeID, Name, Department, Role, Email) VALUES (?, ?, ?, ?, ?)', 
      [EmployeeID, Name, Department, Role, Email]);
    res.status(201).json({ message: 'Employee created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
