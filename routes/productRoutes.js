const express = require('express');
const router = express.Router();
const pc = require('../controllers//productController');
const { protect } = require('../middlewares/authMiddleware');
const { allowRoles } = require('../middlewares//roleMiddleware');

router.get('/', protect, pc.listAll);

router.get('/my', protect, pc.myProducts);

router.get('/create', protect, pc.showCreateForm);
router.post('/create', protect, pc.create);

router.get('/:id', protect, pc.viewItem);

router.get('/:id/edit', protect, pc.showEditForm);
router.post('/:id/edit', protect, pc.update);

router.post('/:id/delete', protect, pc.delete);

module.exports = router;