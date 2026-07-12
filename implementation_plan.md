# Asset Management System - Backend Implementation Plan

Based on the robust frontend features mimicking a role-based Asset Management platform (Admin, Department Head, Employee, Auditor), I have mapped out a complete backend structure. The backend will be built using Node.js and Express, connecting to your provided MySQL dataset.

## User Review Required

> [!WARNING]  
> **Schema Gaps Detected:** The frontend uses data for `Asset Requests (Transfers/Allocations)`, `Notifications`, and `Audits`, but these are missing from the provided MySQL schema. 
> * Do you want to add these tables, or should we exclude/mock these features on the backend for now?
> * **Authentication:** The `Employees` table does not have a `password` field, though `EmployeeID`, `Name`, `Role`, `Department`, and `Email` exist. Should we add a `PasswordHash` column to the `Employees` table, or use a separate `Users` mapping table?

## Proposed Architecture & Stack
- **Framework:** Node.js with Express.js
- **Database Driver:** `mysql2` (with connection pooling for better performance instead of single connection).
- **Middleware:** `cors` (cross-origin), `express.json` (body parser).
- **Authentication:** JWT (JSON Web Tokens) for role-based API protection (`Admin`, `Department Head`, `Employee`, `Auditor`).

## Proposed Folder Structure
```text
Backend/
├── config/
│   └── db.js            # connection pool (mysql2)
├── controllers/
│   ├── authController.js
│   ├── assetController.js
│   ├── employeeController.js
│   ├── allocController.js
│   ├── bookingController.js
│   ├── maintController.js
│   └── orgController.js # Departments & Categories
├── routes/
│   ├── authRoutes.js
│   ├── assetRoutes.js
│   ├── ... (one for each controller)
├── middleware/
│   └── authMiddleware.js # JWT verification and role-checking (e.g., isAdmin)
├── .env                 # DB_PASSWORD, DB_PORT, JWT_SECRET, PORT
└── server.js            # Express setup and route mounting
```

## Proposed API Endpoints

### 1. Authentication & Users (`/api/auth` & `/api/employees`)
- `POST /api/auth/login`: Authenticate user and return JWT with role & department.
- `GET /api/employees`: Fetch all employees (used in Admin Directory and Assigning assets).
- `POST /api/employees`: Register a new employee (Admin only).

### 2. Assets (`/api/assets`)
- `GET /api/assets`: Fetch all assets (can filter by `?department=` or `?status=`).
- `GET /api/assets/:id`: Get asset details.
- `POST /api/assets`: Add a new asset.
- `PUT /api/assets/:id`: Update asset (condition, health, status).
- `GET /api/assets/stats`: Dashboard data (count by category, department, statuses).

### 3. Organization Setup (`/api/org`)
- `GET /api/org/departments`: Fetch departments.
- `POST /api/org/departments`: Add department.
- `GET /api/org/categories`: Fetch categories.
- `POST /api/org/categories`: Add category.

### 4. Allocations & Transfers (`/api/allocations`)
- `GET /api/allocations`: List all allocations/history.
- `POST /api/allocations`: Create an allocation (Admin/Dept Head).
- `PUT /api/allocations/:id`: Update status (e.g., mark as "Returned").

### 5. Bookings (`/api/bookings`)
- `GET /api/bookings`: Fetch resources booked for the calendar/list view.
- `POST /api/bookings`: Create a new booking slot.
- `DELETE /api/bookings/:id`: Cancel a booking.

### 6. Maintenance (`/api/maintenance`)
- `GET /api/maintenance`: List maintenance requests (filtered by role/department).
- `POST /api/maintenance`: Submit an issue (Employee).
- `PUT /api/maintenance/:id`: Approve or Resolve maintenance request (Admin/Dept Head).

## Verification Plan
1. **Database Setup:** Run a `.sql` script creating the provided tables and inserting dummy data (mocking the frontend references).
2. **Postman / REST Client:** Test all CRUD operations and ensure they accurately connect to the DB.
3. **Frontend Integration:** Temporarily swap the `usePersistentState` mock functions in `App.jsx` with actual `fetch`/`axios` calls to the new localhost Express API and verify the UI reflects real DB data.
