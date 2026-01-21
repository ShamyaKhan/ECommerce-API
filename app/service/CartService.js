const mongoose = require("mongoose");
const Cart = require("../models/Cart");

const CreateCartService = async (req) => {
  try {
    let userId = req.headers["userId"];

    let { productId, quantity, size, color } = req.body;

    let postJSON = {
      productID: productId,
      userID: userId,
      quantity: quantity,
      color: color,
      size: size,
    };

    let cart = await Cart.create(postJSON);

    return { status: "Success", message: "Cart added successfully" };
  } catch (err) {
    return { status: "Failed", message: err.message };
  }
};

const ReadCartService = async (req) => {
  try {
    let userId = new mongoose.Types.ObjectId(req.headers["userId"]);

    let matchStage = { $match: { userID: userId } };

    let joinWithProductStage = {
      $lookup: {
        from: "products",
        localField: "productID",
        foreignField: "_id",
        as: "product",
      },
    };

    let cart = await Cart.aggregate([matchStage, joinWithProductStage]);

    return { status: "Success", data: cart };
  } catch (err) {
    return { status: "Failed", data: err.message };
  }
};

const RemoveCartService = async (req) => {
  try {
    let userId = req.headers["userId"];

    let { cartId } = req.body;

    let postJSON = {
      _id: cartId,
      userID: userId,
    };

    await Cart.deleteOne(postJSON);

    return { status: "Success", message: "Cart removed successfully" };
  } catch (err) {
    return { status: "Failed", message: err.message };
  }
};

const UpdateCartService = async (req) => {
  try {
    let userId = req.headers["userId"];

    let { quantity, size, color, cartId } = req.body;

    let postJSON = {
      quantity: quantity,
      color: color,
      size: size,
    };

    let cart = await Cart.updateOne(
      { userID: userId, _id: cartId },
      { $set: postJSON },
    );

    return {
      status: "Success",
      message: "Cart updated successfully",
      data: cart,
    };
  } catch (err) {
    return { status: "Failed", message: err.message };
  }
};

module.exports = {
  CreateCartService,
  ReadCartService,
  RemoveCartService,
  UpdateCartService,
};
