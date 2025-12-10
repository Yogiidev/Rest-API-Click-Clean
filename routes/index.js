const router = require('express').Router();

router.use('/auth', require('./auth'));
router.use('/dashboard', require('./dashboard'));
router.use('/services', require('./services'));
router.use('/payment-methods', require('./payment'));
router.use('/pickup-times', require('./pickup'));
router.use('/promo', require('./promo'));
router.use('/orders', require('./order'));
router.use('/alamat', require('./alamat'));
router.use('/user', require('./user'));

module.exports = router;