const Wish = require("../models/Wish");
const mongoose = require("mongoose");

const CreateWishService = async (req) => {
  try {
    let userId = req.headers["userId"];

    let { productId } = req.body;

    let postJSON = {
      productID: productId,
      userID: userId,
    };

    let wish = await Wish.updateOne(
      postJSON,
      { $set: postJSON },
      { upsert: true },
    );

    return { status: "Success", message: "Wish added successfully" };
  } catch (err) {
    return { status: "Failed", message: err.message };
  }
};

const RemoveWishListService = async (req) => {
  try {
    let userId = req.headers["userId"];

    let { productId } = req.body;

    let postJSON = {
      productID: productId,
      userID: userId,
    };

    await Wish.deleteOne(postJSON);

    return { status: "Success", message: "Wish removed successfully" };
  } catch (err) {
    return { status: "Failed", message: err.message };
  }
};

const ReadWishListService = async (req) => {
  try {
    let userId = new mongoose.Types.ObjectId(req.headers["userId"]);

    let matchStage = {
      $match: {
        userID: userId,
      },
    };

    let joinWithProductStage = {
      $lookup: {
        from: "products",
        localField: "productID",
        foreignField: "_id",
        as: "product",
      },
    };

    let data = await Wish.aggregate([matchStage, joinWithProductStage]);

    return { status: "Success", message: "Read successfully", data };
  } catch (err) {
    return { status: "Failed", data: err.message };
  }
};

module.exports = {
  CreateWishService,
  RemoveWishListService,
  ReadWishListService,
};
