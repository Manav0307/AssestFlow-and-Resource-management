const express = require('express');
const router = express.Router();
const allocController = require('../controllers/allocController');
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', allocController.getAllAllocations);
router.post('/', roleCheck(['Admin', 'Department Head']), allocController.createAllocation);
router.put('/:id', roleCheck(['Admin', 'Department Head']), allocController.updateAllocationStatus);

module.exports = router;
