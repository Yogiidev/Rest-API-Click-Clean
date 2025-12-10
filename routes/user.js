const express = require("express");
const router = express.Router();
const { getUserProfile, updateUserProfile } = require("../controllers/user");
const authMiddleware = require("../middlewares/auth");

router.get("/profile", authMiddleware, getUserProfile);
router.put("/profile", authMiddleware, updateUserProfile);

module.exports = router;
