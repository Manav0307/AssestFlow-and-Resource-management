const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const assetRoutes = require('./routes/assetRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const allocRoutes = require('./routes/allocRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const maintRoutes = require('./routes/maintRoutes');
const orgRoutes = require('./routes/orgRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/allocations', allocRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/maintenance', maintRoutes);
app.use('/api/org', orgRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
