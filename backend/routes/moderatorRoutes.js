
const express = require("express");
const router = express.Router();

const moderatorController = require("../controllers/moderatorController");
const authMiddleware = require("../middleware/auth");
// Protect all moderator routes
router.use(
  authMiddleware.protect,
  authMiddleware.authorize("MODERATOR")
);

// Get all reviews
router.get(
  "/reviews",
  moderatorController.getAllReviews
);

// Approve review
router.put(
  "/reviews/:id/approve",
  moderatorController.approveReview
);

// Reject review
router.put(
  "/reviews/:id/reject",
  moderatorController.rejectReview
);

module.exports = router;
