const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    userID: { type: mongoose.Schema.ObjectId, required: true },
    payable: { type: String, required: true },
    customerDetails: { type: String, required: true },
    shippingDetails: { type: String, required: true },
    transactionID: { type: String, required: true },
    validationID: { type: String, required: true },
    paymentStatus: { type: String, required: true },
    deliveryStatus: { type: String, required: true },
    total: { type: String, required: true },
    vat: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Invoice = mongoose.model("Invoice", invoiceSchema);

module.exports = Invoice;
