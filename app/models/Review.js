const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    userID: { type: mongoose.Schema.ObjectId, required: true },
    productID: { type: mongoose.Schema.ObjectId, required: true },
    des: { type: String, required: true },
    rating: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
