const db = require('../config/db');

exports.getAllAssets = async (req, res) => {
  try {
    const { department, status } = req.query;
    let query = 'SELECT * FROM Assets WHERE 1=1';
    let queryParams = [];

    if (department) {
      query += ' AND Department = ?';
      queryParams.push(department);
    }
    if (status) {
      query += ' AND Status = ?';
      queryParams.push(status);
    }

    const [rows] = await db.query(query, queryParams);
    
    // Map to Frontend expectations
    const mapped = rows.map(r => ({
      id: r.AssetID,
      name: r.AssetName,
      category: r.Category,
      dept: r.Department,
      status: r.Status,
      condition: r.Condition,
      location: r.Location,
      purchase: r.PuchaseDate,
      warranty: r.WarrantyExpiry,
      holder: r.CurrentHolder,
      health: r.HealthScore
    }));
    
    res.json(mapped);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAssetById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Assets WHERE AssetID = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Asset not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createAsset = async (req, res) => {
  try {
    const { AssetID, AssetName, Category, Department, Status, Condition, Location, PuchaseDate, WarrantyExpiry, CurrentHolder, HealthScore } = req.body;
    const query = `
      INSERT INTO Assets (AssetID, AssetName, Category, Department, Status, Condition, Location, PuchaseDate, WarrantyExpiry, CurrentHolder, HealthScore)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await db.query(query, [AssetID, AssetName, Category, Department, Status, Condition, Location, PuchaseDate, WarrantyExpiry, CurrentHolder, HealthScore]);
    res.status(201).json({ message: 'Asset created successfully', AssetID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateAsset = async (req, res) => {
  try {
    const { Status, Condition, HealthScore, CurrentHolder, Location } = req.body;
    const { id } = req.params;
    const query = `
      UPDATE Assets 
      SET Status = COALESCE(?, Status), Condition = COALESCE(?, Condition), HealthScore = COALESCE(?, HealthScore), 
          CurrentHolder = COALESCE(?, CurrentHolder), Location = COALESCE(?, Location)
      WHERE AssetID = ?
    `;
    await db.query(query, [Status, Condition, HealthScore, CurrentHolder, Location, id]);
    res.json({ message: 'Asset updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    // Simplified dashboard stats logic based on DB grouping
    const [statusStats] = await db.query('SELECT Status as status, COUNT(*) as count FROM Assets GROUP BY Status');
    const [catStats] = await db.query('SELECT Category as category, COUNT(*) as count FROM Assets GROUP BY Category');
    const [deptStats] = await db.query('SELECT Department as department, COUNT(*) as count FROM Assets GROUP BY Department');
    
    res.json({
      statusDistribution: statusStats,
      categoryDistribution: catStats,
      departmentDistribution: deptStats
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
