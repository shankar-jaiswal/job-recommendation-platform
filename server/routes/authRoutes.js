const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Test route for logged-in users
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected profile route accessed",
    user: req.user,
  });
});

// Test route only for admin
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    message: "Admin route accessed successfully",
  });
});

module.exports = router;