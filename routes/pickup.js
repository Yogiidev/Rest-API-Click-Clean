const router = require("express").Router();
const { getPickupTimes } = require("../controllers/pickup");

router.get("/", getPickupTimes);

module.exports = router;
