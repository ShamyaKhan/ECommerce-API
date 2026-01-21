const Review = require("../models/Review");

const CreateReviewService = async (req) => {
  try {
    let userId = req.headers["userId"];
    let { productId, des, rating } = req.body;
    let postJSON = {
      productID: productId,
      des: des,
      rating: rating,
      userID: userId,
    };

    let review = await Review.updateOne(
      { userID: userId, productID: productId },
      { $set: postJSON },
      { upsert: true },
    );

    return { status: "Success", data: review };
  } catch (err) {
    return { status: "Failed", data: err.message };
  }
};

const UpdateReviewService = async (req) => {
  try {
    let userId = req.headers["userId"];
    let { productId, des, rating } = req.body;
    let postJSON = {
      productID: productId,
      des: des,
      rating: rating,
      userID: userId,
    };

    let review = await Review.updateOne(
      { userID: userId, productID: productId },
      { $set: postJSON },
      { upsert: true },
    );

    return { status: "Success", data: review };
  } catch (err) {
    return { status: "Failed", data: err.message };
  }
};

module.exports = { CreateReviewService, UpdateReviewService };
