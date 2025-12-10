const express = require("express");
const router = express.Router();
const {createOrder, deleteOrder, getMyOrders, 
} = require("../controllers/order");

router.post("/create", createOrder);
router.delete("/:id", deleteOrder);
router.get("/me", getMyOrders);

module.exports = router;
