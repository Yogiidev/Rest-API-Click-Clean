const router = require("express").Router();
const { getPaymentMethods } = require("../controllers/payment");

router.get("/", getPaymentMethods);

module.exports = router;
