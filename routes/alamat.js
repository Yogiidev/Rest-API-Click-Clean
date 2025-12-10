const express = require('express');
const router = express.Router();
const { createAlamat, getMyAlamat, deleteAlamat } = require('../controllers/alamat');

router.post('/', createAlamat);
router.get('/me', getMyAlamat);
router.delete('/:id', deleteAlamat);

module.exports = router;
