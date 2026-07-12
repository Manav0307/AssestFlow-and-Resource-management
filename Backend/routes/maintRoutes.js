const express = require('express');
const router = express.Router();
const maintController = require('../controllers/maintController');
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', maintController.getAllMaintenance);
router.post('/', maintController.createMaintenance);
router.put('/:id', roleCheck(['Admin', 'Department Head']), maintController.updateMaintenance);

module.exports = router;
