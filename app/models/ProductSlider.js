const mongoose = require("mongoose");

const productSliderSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    des: { type: String, required: true },
    price: { type: String, required: true },
    img: { type: String, required: true },
    productID: { type: mongoose.Schema.ObjectId, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const ProductSlider = mongoose.model("ProductSlider", productSliderSchema);

module.exports = ProductSlider;
