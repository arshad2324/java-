
const Review = require("../models/Review");

// Submit a review
const createReview = async (req, res) => {
  try {
    const { itemName, rating, comment } = req.body;

    if (!itemName || rating === undefined || !comment) {
      return res.status(400).json({
        message: "Please provide item name, rating and comment."
      });
    }

    if (
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5."
      });
    }

    const normalizedItemName = itemName.trim().toLowerCase();

    if (!normalizedItemName || !comment.trim()) {
      return res.status(400).json({
        message: "Item name and comment cannot be empty."
      });
    }

    const existingReview = await Review.findOne({
      userId: req.user._id,
      itemName: normalizedItemName
    });

    if (existingReview) {
      return res.status(400).json({
        message: "You have already reviewed this item."
      });
    }

    const review = await Review.create({
      userId: req.user._id,
      itemName: normalizedItemName,
      rating: Number(rating),
      comment: comment.trim()
    });

    return res.status(201).json({
      message: "Review submitted successfully.",
      review
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already reviewed this item."
      });
    }

    return res.status(500).json({
      message: "Failed to submit review.",
      error: error.message
    });
  }
};

// Get logged-in user's reviews
const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json(reviews);

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch your reviews."
    });
  }
};

// Get all reviews (Moderator)
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(reviews);

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch all reviews."
    });
  }
};

// Approve or reject a review
const updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["APPROVED", "REJECTED"].includes(status)) {
      return res.status(400).json({
        message: "Status must be APPROVED or REJECTED."
      });
    }

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found."
      });
    }

    review.status = status;
    await review.save();

    return res.status(200).json({
      message: `Review ${status.toLowerCase()} successfully.`,
      review
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to update review status.",
      error: error.message
    });
  }
};
// Get approved reviews (Public)
const getPublicReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      status: "APPROVED"
    })
      .populate("userId", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json(reviews);

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch public reviews."
    });
  }
};
// Edit an existing review
const updateReview = async (req, res) => {
  try {
    const { itemName, rating, comment } = req.body;

    const review = await Review.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found or you are not authorized."
      });
    }

    if (!itemName || rating === undefined || !comment) {
      return res.status(400).json({
        message: "Please provide item name, rating and comment."
      });
    }

    const normalizedItemName = itemName.trim().toLowerCase();

    if (
      !normalizedItemName ||
      !comment.trim() ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        message: "Please provide valid review details."
      });
    }

    const duplicateReview = await Review.findOne({
      userId: req.user._id,
      itemName: normalizedItemName,
      _id: { $ne: review._id }
    });

    if (duplicateReview) {
      return res.status(400).json({
        message: "You have already reviewed this item."
      });
    }

    review.itemName = normalizedItemName;
    review.rating = Number(rating);
    review.comment = comment.trim();
    review.status = "PENDING";

    await review.save();

    return res.status(200).json({
      message: "Review updated successfully. It is pending moderator approval.",
      review
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to update review.",
      error: error.message
    });
  }
};
// Delete user's own review
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found or you are not authorized."
      });
    }

    return res.status(200).json({
      message: "Review deleted successfully."
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete review.",
      error: error.message
    });
  }
};
module.exports = {
  createReview,
  getMyReviews,
  getAllReviews,
  updateReviewStatus,
  getPublicReviews,
  updateReview,
  deleteReview
};
