const express = require('express');
const router = express.Router();
const cc = require('../controllers/categoryController');
const { protect } = require('../middlewares/authMiddleware');
const { allowRoles } = require('../middlewares/roleMiddleware');

router.get('/', protect, cc.list);
router.post('/create', protect, allowRoles('admin'), cc.create);
router.post('/:id/delete', protect, allowRoles('admin'), cc.delete);
router.post('/:id/update', protect, allowRoles('admin'), cc.update);

module.exports = router;