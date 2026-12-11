
const express = require("express");

const router = express.Router();

const {
  createReview,
  getMyReviews,
  getAllReviews,
  updateReviewStatus,
  getPublicReviews,
  updateReview,
  deleteReview
} = require("../controllers/reviewController");

const { protect, authorize } = require("../middleware/auth");

// PUBLIC route
router.get("/public", getPublicReviews);

// USER routes
router.post("/", protect, authorize("USER"), createReview);

router.get(
  "/my-reviews",
  protect,
  authorize("USER"),
  getMyReviews
);

// EDIT USER REVIEW
router.put(
  "/:id",
  protect,
  authorize("USER"),
  updateReview
);

// DELETE USER REVIEW
router.delete(
  "/:id",
  protect,
  authorize("USER"),
  deleteReview
);

// MODERATOR routes
router.get(
  "/all",
  protect,
  authorize("MODERATOR"),
  getAllReviews
);

router.patch(
  "/:id/status",
  protect,
  authorize("MODERATOR"),
  updateReviewStatus
);

module.exports = router;
