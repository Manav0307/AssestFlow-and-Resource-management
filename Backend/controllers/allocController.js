const db = require('../config/db');

exports.getAllAllocations = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM allocation');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createAllocation = async (req, res) => {
  try {
    const { AllocationID, AssetID, EmployeeID, ExpectedReturn } = req.body;
    const AllocatedDate = new Date();
    const Status = 'Active';

    // Begin a simple transaction-like logic: update Asset status and insert allocation
    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
      await connection.query(
        'INSERT INTO allocation (AllocationID, AssetID, EmployeeID, AllocatedDate, ExpectedReturn, Status) VALUES (?, ?, ?, ?, ?, ?)',
        [AllocationID, AssetID, EmployeeID, AllocatedDate, ExpectedReturn, Status]
      );
      
      await connection.query('UPDATE Assets SET Status = ?, CurrentHolder = ? WHERE AssetID = ?', 
        ['Allocated', EmployeeID, AssetID]);

      await connection.commit();
      res.status(201).json({ message: 'Allocation created' });
    } catch (insertErr) {
      await connection.rollback();
      throw insertErr;
    } finally {
      connection.release();
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateAllocationStatus = async (req, res) => {
  try {
    const { Status } = req.body;
    const { id } = req.params;
    
    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
      // Find asset
      const [alloc] = await connection.query('SELECT AssetID FROM allocation WHERE AllocationID = ?', [id]);
      if (alloc.length === 0) throw new Error('Allocation not found');
      
      await connection.query('UPDATE allocation SET Status = ? WHERE AllocationID = ?', [Status, id]);
      
      if (Status === 'Returned') {
        await connection.query('UPDATE Assets SET Status = ?, CurrentHolder = NULL WHERE AssetID = ?', 
          ['Available', alloc[0].AssetID]);
      }
      
      await connection.commit();
      res.json({ message: 'Allocation updated' });
    } catch (errInner) {
      await connection.rollback();
      throw errInner;
    } finally {
      connection.release();
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
