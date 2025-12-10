const express = require('express');
const router = express.Router();
const { validatePromo, getAllPromos } = require('../controllers/promo');

router.post('/validate', validatePromo);
router.get('/', getAllPromos);

module.exports = router;
