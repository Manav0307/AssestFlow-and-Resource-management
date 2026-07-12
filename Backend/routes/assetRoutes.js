const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', assetController.getAllAssets);
router.get('/stats', assetController.getDashboardStats);
router.get('/:id', assetController.getAssetById);
router.post('/', roleCheck(['Admin', 'Department Head']), assetController.createAsset);
router.put('/:id', roleCheck(['Admin', 'Department Head']), assetController.updateAsset);

module.exports = router;
