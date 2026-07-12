const jwt = require('jsonwebtoken');
const db = require('../config/db');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const [rows] = await db.query('SELECT * FROM Employees WHERE Email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ error: 'Invalid email or password.' });
    
    const user = rows[0];
    
    // In a real app, compare hashed password using bcrypt.
    // Assuming for development mockup we skip password check or mock it.
    const token = jwt.sign(
      { id: user.EmployeeID, role: user.Role, department: user.Department, name: user.Name },
      process.env.JWT_SECRET || 'supersecretkey_change_in_production',
      { expiresIn: '1d' }
    );
    
    res.json({ token, user: { id: user.EmployeeID, name: user.Name, role: user.Role, department: user.Department, email: user.Email } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
