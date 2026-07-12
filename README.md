# AssetFlow - Enterprise Asset & Resource Management System

![AssetFlow](https://via.placeholder.com/1200x400?text=AssetFlow+-+Asset+%26+Resource+Management)

**AssetFlow** is a comprehensive, role-based Enterprise Asset and Resource Management System developed for the Odoo Hackathon 2026. It provides a robust platform for tracking, allocating, and maintaining organizational assets and resources across various departments, with tailored experiences for Administrators, Department Heads, Employees, and Auditors.

## 🌟 Key Features

- **Role-Based Access Control (RBAC):** Secure authentication with JWT. Tailored interfaces and permissions for `Admin`, `Department Head`, `Employee`, and `Auditor`.
- **Asset Tracking:** Detailed asset directory with filtering by department, category, and status (e.g., active, maintenance, retired).
- **Resource Booking & Allocations:** Seamlessly allocate assets to employees or departments, and track borrowing history.
- **Maintenance Management:** Employees can submit maintenance requests; Admins/Department Heads can approve and resolve issues.
- **Customizable Organization Setup:** Manage departments and asset categories easily via the Admin dashboard.
- **Dashboard & Analytics:** Visual insights and statistics on asset distribution, statuses, and categories using Recharts and Framer Motion for smooth animations.

## 🛠️ Technology Stack

**Frontend:**
- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS 4
- **Animations & Charts:** Framer Motion, Recharts
- **Icons:** Lucide React

**Backend:**
- **Runtime:** Node.js
- **Framework:** Express 5.x
- **Database:** MySQL (using `mysql2` with connection pooling)
- **Security:** JWT (JSON Web Tokens) for auth, `bcryptjs` for password hashing, `cors`
- **Configuration:** `dotenv` for environment variables

## 📁 Project Structure

The project is divided into an Express-based API backend and a Vite-powered React frontend:

```text
AssetFlow-and-Resource-management/
├── Backend/                 # Node.js + Express Backend
│   ├── config/              # Database config
│   ├── controllers/         # Request handling logic
│   ├── middleware/          # JWT and role-checking middlewares
│   ├── routes/              # API routing mapping
│   ├── server.js            # Entry point for backend
│   └── package.json         
│
├── Frontend/                # React + Vite Frontend
│   ├── src/                 # Application source code
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Application views
│   │   ├── App.jsx          # Main application component
│   │   └── main.jsx         # React DOM entry
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v18 or higher recommended)
- [MySQL](https://www.mysql.com/) database server

### 1. Database Setup
1. Create a MySQL database (e.g., `assetflow_db`).
2. Run the provided `.sql` initialization script (if applicable) to create the schema (Users, Assets, Departments, Allocations, Maintenance, etc.).

### 2. Backend Setup
```bash
cd Backend
npm install

# Create a .env file based on environment variables
# Set PORT, DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET
```
Start the backend server:
```bash
npm start
# or via node directly: node server.js
```
*The backend should default to `http://localhost:5000` or the port specified in your `.env`.*

### 3. Frontend Setup
Open a new terminal window:
```bash
cd Frontend
npm install
```
Start the frontend development server:
```bash
npm run dev
```
*The frontend should run on `http://localhost:5173` or a similar port assigned by Vite.*

## 🔗 Core API Endpoints

- **Auth:** `POST /api/auth/login`, `POST /api/employees` (Register new employees)
- **Assets:** `GET /api/assets`, `POST /api/assets`, `PUT /api/assets/:id`
- **Organization:** `GET /api/org/departments`, `GET /api/org/categories`
- **Allocations:** `GET /api/allocations`, `POST /api/allocations`
- **Maintenance:** `GET /api/maintenance`, `POST /api/maintenance` (Submit issue), `PUT /api/maintenance/:id`

## 🤝 Contributing
Feel free to open an issue or submit a pull request if you want to contribute to the AssetFlow ecosystem.

## 📄 License
This system is an open-source project created for the Odoo Hackathon 2026. Ensure adherence to the hackathon's submission guidelines regarding usage and licensing.
