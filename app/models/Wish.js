const mongoose = require("mongoose");

const wishSchema = new mongoose.Schema(
  {
    productID: { type: mongoose.Schema.ObjectId, required: true },
    userID: { type: mongoose.Schema.ObjectId, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Wish = mongoose.model("Wish", wishSchema);

module.exports = Wish;
