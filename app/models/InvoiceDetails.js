const mongoose = require("mongoose");

const invoiceDetailsSchema = new mongoose.Schema(
  {
    productID: { type: mongoose.Schema.ObjectId, required: true },
    userID: { type: mongoose.Schema.ObjectId, required: true },
    invoiceID: { type: mongoose.Schema.ObjectId, required: true },
    color: { type: String, required: true },
    quantity: { type: String, required: true },
    price: { type: String, required: true },
    size: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const InvoiceDetails = mongoose.model("InvoiceDetails", invoiceDetailsSchema);

module.exports = InvoiceDetails;
