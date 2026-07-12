// SCHEMA:-

// Categories:-
// CategoryID,  category

// Departments:- 
// DepartmentID, Department

// Employees:- 
// EmployeeID, Name, Department, Role, Email

// Assets:- 
// AssetID, AssetName, Category, Department, Status, Condition, Location, PuchaseDate, WarrantyExpiry, CurrentHolder, HealthScore

// allocation:-
// AllocationID, AssetID, EmployeeID, AllocatedDate, ExpectedReturn, Status

// bookings:-
// BookingID, Resource, Department, BookedBy, Date, Slot

// maintaince:-
// RequestID, AssetID, Issue, Priority, Status

require('dotenv').config();
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD,
  database: 'odoo',
  port: process.env.DB_PORT || 3306,
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL as id', connection.threadId);

  connection.query('SELECT * FROM assets', (err, results) => {
    if (err) throw err;
    console.log(results);
    connection.end(); // now called only after query finishes
  });
});