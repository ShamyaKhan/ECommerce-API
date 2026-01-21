const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    productID: { type: mongoose.Schema.ObjectId, required: true },
    userID: { type: mongoose.Schema.ObjectId, required: true },
    color: { type: String, required: true },
    quantity: { type: String, required: true },
    size: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Cart = mongoose.model("Cart", cartSchema);

module.exports = Cart;
