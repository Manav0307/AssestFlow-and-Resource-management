const mysql = require('mysql2/promise');
require('dotenv').config();

const DEPARTMENTS = ["Engineering", "Facilities", "Field Ops", "HR", "Sales", "Finance"];
const CATEGORIES = [
  { name: "Electronics" }, { name: "Furniture" },
  { name: "Vehicles" }, { name: "IT Equipment" },
  { name: "Meeting Rooms" }, { name: "AV Equipment" },
];
const EMPLOYEES = [
  { id: "EMP001", name: "Priya Shah", dept: "Engineering", role: "Department Head", email: "priya.shah@assetflow.com", status: "Active" },
  { id: "EMP002", name: "Amit Kumar", dept: "Facilities", role: "Asset Manager", email: "amit.kumar@assetflow.com", status: "Active" },
  { id: "EMP003", name: "Rohan Gupta", dept: "Field Ops", role: "Department Head", email: "rohan.gupta@assetflow.com", status: "Active" },
  { id: "EMP004", name: "Anjali Patel", dept: "HR", role: "Department Head", email: "anjali.patel@assetflow.com", status: "Active" },
  { id: "EMP005", name: "Rahul Mehta", dept: "Sales", role: "Department Head", email: "rahul.mehta@assetflow.com", status: "Active" },
  { id: "EMP006", name: "Neha Sharma", dept: "Finance", role: "Department Head", email: "neha.sharma@assetflow.com", status: "Active" },
  { id: "EMP011", name: "Khushi Bhatt", dept: "Sales", role: "Employee", email: "khushi.bhatt@assetflow.com", status: "Active" },
  { id: "EMP014", name: "Aryan Joshi", dept: "Field Ops", role: "Employee", email: "aryan.joshi@assetflow.com", status: "Active" },
  { id: "EMP040", name: "Khushi Joshi", dept: "Facilities", role: "Employee", email: "khushi.joshi@assetflow.com", status: "Active" },
  { id: "EMP054", name: "Dev Joshi", dept: "Facilities", role: "Employee", email: "dev.joshi@assetflow.com", status: "Active" },
  { id: "EMP063", name: "Khushi Trivedi", dept: "Finance", role: "Employee", email: "khushi.trivedi@assetflow.com", status: "Active" },
  { id: "EMP068", name: "Sneha Shah", dept: "Facilities", role: "Employee", email: "sneha.shah@assetflow.com", status: "Active" },
  { id: "EMP069", name: "Dev Joshi", dept: "Field Ops", role: "Employee", email: "dev.joshi2@assetflow.com", status: "Active" },
  { id: "EMP101", name: "Vivek Bhatt", dept: "Sales", role: "Employee", email: "vivek.bhatt@assetflow.com", status: "Active" },
  { id: "EMP114", name: "Karan Pandya", dept: "HR", role: "Employee", email: "karan.pandya@assetflow.com", status: "Inactive" },
];
const INITIAL_ASSETS = [
  { id: "AF-0019", name: "Dell Latitude 5440", category: "Electronics", dept: "Finance", status: "Allocated", condition: "Fair", location: "Warehouse", purchase: "2022-01-30", warranty: "2025-01-29", holder: "EMP068", health: 80, serial: "SN-88213X", cost: 92000, bookable: false },
  { id: "AF-0004", name: "Innovation Hub", category: "Meeting Rooms", dept: "Sales", status: "Allocated", condition: "Excellent", location: "Warehouse", purchase: "2025-01-11", warranty: "2028-01-11", holder: "EMP004", health: 56, serial: "RM-4471", cost: 410000, bookable: true },
  { id: "AF-0016", name: "Dell 27 Monitor", category: "Electronics", dept: "Field Ops", status: "Allocated", condition: "Poor", location: "Meeting Floor", purchase: "2024-09-01", warranty: "2027-09-01", holder: "EMP054", health: 84, serial: "SN-33012M", cost: 18500, bookable: false },
  { id: "AF-0025", name: "Sony Camera", category: "AV Equipment", dept: "Sales", status: "Allocated", condition: "Good", location: "Reception", purchase: "2025-02-07", warranty: "2028-02-07", holder: "EMP004", health: 92, serial: "SN-77031C", cost: 64000, bookable: true },
  { id: "AF-0102", name: "HP LaserJet Printer", category: "Electronics", dept: "Finance", status: "Allocated", condition: "Good", location: "IT Store", purchase: "2022-07-01", warranty: "2025-06-30", holder: "EMP114", health: 90, serial: "SN-10982P", cost: 27500, bookable: false },
  { id: "AF-0026", name: "BenQ Projector", category: "AV Equipment", dept: "Engineering", status: "Available", condition: "Excellent", location: "Warehouse", purchase: "2024-07-19", warranty: "2027-07-19", holder: null, health: 78, serial: "SN-55210B", cost: 51000, bookable: true },
  { id: "AF-0030", name: "UPS", category: "IT Equipment", dept: "HR", status: "Available", condition: "Excellent", location: "IT Store", purchase: "2025-01-29", warranty: "2028-01-29", holder: null, health: 76, serial: "SN-99201U", cost: 21000, bookable: false },
  { id: "AF-0041", name: "Epson Projector", category: "AV Equipment", dept: "Finance", status: "Available", condition: "Good", location: "Parking", purchase: "2021-08-26", warranty: "2024-08-25", holder: null, health: 80, serial: "SN-40213E", cost: 47000, bookable: true },
  { id: "AF-0002", name: "Standing Desk", category: "Furniture", dept: "Finance", status: "Reserved", condition: "Good", location: "Engineering Lab", purchase: "2022-02-10", warranty: "2025-02-09", holder: null, health: 78, serial: "SN-22014D", cost: 15200, bookable: false },
  { id: "AF-0020", name: "Sony Camera", category: "AV Equipment", dept: "Engineering", status: "Reserved", condition: "Poor", location: "Warehouse", purchase: "2025-01-18", warranty: "2028-01-18", holder: null, health: 83, serial: "SN-77032C", cost: 64000, bookable: true },
  { id: "AF-0008", name: "Toyota Innova", category: "Vehicles", dept: "Sales", status: "Under Maintenance", condition: "Poor", location: "IT Store", purchase: "2023-12-23", warranty: "2026-12-22", holder: null, health: 78, serial: "SN-VEH-088", cost: 1450000, bookable: true },
  { id: "AF-0013", name: "WiFi Router", category: "IT Equipment", dept: "Finance", status: "Under Maintenance", condition: "Fair", location: "Reception", purchase: "2024-10-18", warranty: "2027-10-18", holder: null, health: 62, serial: "SN-13029R", cost: 8200, bookable: false },
  { id: "AF-0018", name: "Wireless Microphone", category: "AV Equipment", dept: "HR", status: "Under Maintenance", condition: "Poor", location: "Engineering Lab", purchase: "2025-01-02", warranty: "2028-01-02", holder: null, health: 80, serial: "SN-18092M", cost: 6400, bookable: true },
  { id: "AF-0001", name: "MacBook Air M3", category: "Electronics", dept: "HR", status: "Lost", condition: "Good", location: "Parking", purchase: "2024-05-21", warranty: "2027-05-21", holder: null, health: 55, serial: "SN-01245A", cost: 118000, bookable: false },
  { id: "AF-0006", name: "Honda City", category: "Vehicles", dept: "Sales", status: "Lost", condition: "Excellent", location: "Sales Cabin", purchase: "2024-10-06", warranty: "2027-10-06", holder: null, health: 71, serial: "SN-VEH-006", cost: 1180000, bookable: false },
  { id: "AF-0009", name: "Forklift", category: "Vehicles", dept: "Sales", status: "Retired", condition: "Good", location: "Meeting Floor", purchase: "2024-11-06", warranty: "2027-11-06", holder: null, health: 58, serial: "SN-VEH-009", cost: 620000, bookable: false },
  { id: "AF-0012", name: "HP LaserJet Printer", category: "Electronics", dept: "HR", status: "Retired", condition: "Excellent", location: "Parking", purchase: "2021-03-21", warranty: "2024-03-20", holder: null, health: 60, serial: "SN-10983P", cost: 27500, bookable: false },
  { id: "AF-0023", name: "Bookshelf", category: "Furniture", dept: "Sales", status: "Allocated", condition: "Fair", location: "IT Store", purchase: "2022-05-03", warranty: "2025-05-02", holder: "EMP011", health: 87, serial: "SN-23048B", cost: 9800, bookable: false },
  { id: "AF-0107", name: "Innovation Hub", category: "Meeting Rooms", dept: "Engineering", status: "Allocated", condition: "Excellent", location: "IT Store", purchase: "2021-12-06", warranty: "2024-12-05", holder: "EMP101", health: 95, serial: "RM-1073", cost: 410000, bookable: true },
  { id: "AF-0106", name: "iPhone 15", category: "Electronics", dept: "Sales", status: "Allocated", condition: "Good", location: "Warehouse", purchase: "2021-12-06", warranty: "2024-12-05", holder: "EMP040", health: 91, serial: "SN-10692I", cost: 79000, bookable: false },
];
const ALLOCATIONS = [
  { id: "AL-003", assetId: "AF-0017", emp: "EMP103", date: "2026-02-03", ret: "2026-08-02", status: "Active" },
  { id: "AL-005", assetId: "AF-0030", emp: "EMP065", date: "2026-05-31", ret: "2026-11-27", status: "Active" },
  { id: "AL-014", assetId: "AF-0002", emp: "EMP111", date: "2026-02-18", ret: "2026-08-17", status: "Active" },
  { id: "AL-027", assetId: "AF-0255", emp: "EMP011", date: "2026-01-29", ret: "2026-07-28", status: "Active" },
  { id: "AL-001", assetId: "AF-0064", emp: "EMP120", date: "2026-06-20", ret: "2026-12-17", status: "Returned" },
  { id: "AL-004", assetId: "AF-0179", emp: "EMP011", date: "2026-06-16", ret: "2026-12-13", status: "Returned" },
];
const INITIAL_BOOKINGS = [
  { id: "BK-001", resource: "Innovation Hub", dept: "Field Ops", by: "EMP024", date: "2026-07-13", slot: "11:00–12:00" },
  { id: "BK-005", resource: "Innovation Hub", dept: "Sales", by: "EMP011", date: "2026-07-13", slot: "09:00–10:00" },
  { id: "BK-018", resource: "Board Room", dept: "Facilities", by: "EMP005", date: "2026-07-13", slot: "11:00–12:00" },
];
const INITIAL_MAINTENANCE = [
  { id: "MR-002", assetId: "AF-0150", issue: "Cleaning", priority: "Medium", status: "Pending", raisedBy: "EMP011" },
  { id: "MR-019", assetId: "AF-0142", issue: "Broken wheel", priority: "Critical", status: "Pending", raisedBy: "EMP014" },
  { id: "MR-003", assetId: "AF-0208", issue: "Network failure", priority: "Critical", status: "Approved", raisedBy: "EMP004" },
  { id: "MR-005", assetId: "AF-0056", issue: "Broken wheel", priority: "Low", status: "In Progress", raisedBy: "EMP001" },
  { id: "MR-018", assetId: "AF-0232", issue: "Broken wheel", priority: "Critical", status: "Resolved", raisedBy: "EMP001" },
];

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'odoo',
    port: process.env.DB_PORT || 3306,
  });

  try {
    console.log("Connected to DB, creating tables...");
    
    await connection.query(`
      CREATE TABLE IF NOT EXISTS Categories (
        CategoryID INT AUTO_INCREMENT PRIMARY KEY,
        category VARCHAR(100)
      )
    `);
    
    await connection.query(`
      CREATE TABLE IF NOT EXISTS Departments (
        DepartmentID INT AUTO_INCREMENT PRIMARY KEY,
        Department VARCHAR(100)
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Employees (
        EmployeeID VARCHAR(50) PRIMARY KEY,
        Name VARCHAR(100),
        Department VARCHAR(100),
        Role VARCHAR(100),
        Email VARCHAR(100)
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Assets (
        AssetID VARCHAR(50) PRIMARY KEY,
        AssetName VARCHAR(100),
        Category VARCHAR(100),
        Department VARCHAR(100),
        Status VARCHAR(50),
        ConditionStatus VARCHAR(50), 
        Location VARCHAR(100),
        PurchaseDate VARCHAR(50),
        WarrantyExpiry VARCHAR(50),
        CurrentHolder VARCHAR(50),
        HealthScore INT
      )
    `);
    // Note: Use ConditionStatus instead of Condition as Condition is a reserved keyword in some SQL engines. Wait, user provided "Condition" in schema. Let's stick to what's possible, `Condition` can be quoted. I'll just quote it `\`Condition\``. Or change to ConditionStatus. I'll use \`Condition\`.
    // Actually backticks for all just to be safe.
    
    await connection.query(`ALTER TABLE Assets CHANGE COLUMN ConditionStatus \`Condition\` VARCHAR(50)`).catch(()=>null);
    await connection.query(`ALTER TABLE Assets CHANGE COLUMN PurchaseDate PuchaseDate VARCHAR(50)`).catch(()=>null); // Frontend had typo match DB

    await connection.query(`
      CREATE TABLE IF NOT EXISTS allocation (
        AllocationID VARCHAR(50) PRIMARY KEY,
        AssetID VARCHAR(50),
        EmployeeID VARCHAR(50),
        AllocatedDate VARCHAR(50),
        ExpectedReturn VARCHAR(50),
        Status VARCHAR(50)
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        BookingID VARCHAR(50) PRIMARY KEY,
        Resource VARCHAR(100),
        Department VARCHAR(100),
        BookedBy VARCHAR(50),
        Date VARCHAR(50),
        Slot VARCHAR(50)
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS maintaince (
        RequestID VARCHAR(50) PRIMARY KEY,
        AssetID VARCHAR(50),
        Issue VARCHAR(200),
        Priority VARCHAR(50),
        Status VARCHAR(50)
      )
    `);

    console.log("Truncating existing data...");
    await connection.query("SET FOREIGN_KEY_CHECKS = 0;");
    await connection.query("TRUNCATE TABLE Categories;");
    await connection.query("TRUNCATE TABLE Departments;");
    await connection.query("TRUNCATE TABLE Employees;");
    await connection.query("TRUNCATE TABLE Assets;");
    await connection.query("TRUNCATE TABLE allocation;");
    await connection.query("TRUNCATE TABLE bookings;");
    await connection.query("TRUNCATE TABLE maintaince;");
    await connection.query("SET FOREIGN_KEY_CHECKS = 1;");

    console.log("Inserting data...");

    for (const c of CATEGORIES) {
      await connection.query("INSERT INTO Categories (category) VALUES (?)", [c.name]);
    }
    for (const d of DEPARTMENTS) {
      await connection.query("INSERT INTO Departments (Department) VALUES (?)", [d]);
    }
    for (const e of EMPLOYEES) {
      await connection.query("INSERT INTO Employees (EmployeeID, Name, Department, Role, Email) VALUES (?, ?, ?, ?, ?)", [e.id, e.name, e.dept, e.role, e.email]);
    }
    for (const a of INITIAL_ASSETS) {
      await connection.query("INSERT INTO Assets (AssetID, AssetName, Category, Department, Status, `Condition`, Location, PuchaseDate, WarrantyExpiry, CurrentHolder, HealthScore) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", 
      [a.id, a.name, a.category, a.dept, a.status, a.condition, a.location, a.purchase, a.warranty, a.holder || null, a.health]);
    }
    for (const a of ALLOCATIONS) {
      await connection.query("INSERT INTO allocation (AllocationID, AssetID, EmployeeID, AllocatedDate, ExpectedReturn, Status) VALUES (?, ?, ?, ?, ?, ?)", [a.id, a.assetId, a.emp, a.date, a.ret, a.status]);
    }
    for (const b of INITIAL_BOOKINGS) {
      await connection.query("INSERT INTO bookings (BookingID, Resource, Department, BookedBy, Date, Slot) VALUES (?, ?, ?, ?, ?, ?)", [b.id, b.resource, b.dept, b.by, b.date, b.slot]);
    }
    for (const m of INITIAL_MAINTENANCE) {
      await connection.query("INSERT INTO maintaince (RequestID, AssetID, Issue, Priority, Status) VALUES (?, ?, ?, ?, ?)", [m.id, m.assetId, m.issue, m.priority, m.status]);
    }

    console.log("Seed complete!");
  } catch (e) {
    console.error(e);
  } finally {
    await connection.end();
  }
}

seed();
