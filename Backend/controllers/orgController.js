const db = require('../config/db');

exports.getDepartments = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Departments');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createDepartment = async (req, res) => {
  try {
    const { DepartmentID, Department } = req.body;
    await db.query('INSERT INTO Departments (DepartmentID, Department) VALUES (?, ?)', [DepartmentID, Department]);
    res.status(201).json({ message: 'Department created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Categories');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { CategoryID, category } = req.body;
    await db.query('INSERT INTO Categories (CategoryID, category) VALUES (?, ?)', [CategoryID, category]);
    res.status(201).json({ message: 'Category created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
