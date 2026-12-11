
const Review = require("../models/Review");

// GET ALL REVIEWS
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch reviews",
      error: error.message
    });
  }
};

// APPROVE REVIEW
const approveReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: "APPROVED" },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    res.status(200).json({
      message: "Review approved successfully",
      review
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to approve review",
      error: error.message
    });
  }
};

// REJECT REVIEW
const rejectReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: "REJECTED" },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    res.status(200).json({
      message: "Review rejected successfully",
      review
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to reject review",
      error: error.message
    });
  }
};

module.exports = {
  getAllReviews,
  approveReview,
  rejectReview
};
