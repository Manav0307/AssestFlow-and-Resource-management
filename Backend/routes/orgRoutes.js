const express = require('express');
const router = express.Router();
const orgController = require('../controllers/orgController');
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/departments', orgController.getDepartments);
router.post('/departments', roleCheck(['Admin']), orgController.createDepartment);

router.get('/categories', orgController.getCategories);
router.post('/categories', roleCheck(['Admin']), orgController.createCategory);

module.exports = router;
