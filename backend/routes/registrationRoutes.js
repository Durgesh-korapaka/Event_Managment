const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations
} = require("../controllers/registrationController");

router.post("/:eventId", authMiddleware, registerForEvent);
router.delete("/:eventId", authMiddleware, cancelRegistration);
router.get("/my", authMiddleware, getMyRegistrations);

module.exports = router;