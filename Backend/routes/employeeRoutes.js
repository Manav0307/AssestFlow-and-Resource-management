const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', employeeController.getAllEmployees);
router.post('/', roleCheck(['Admin']), employeeController.createEmployee);

module.exports = router;
