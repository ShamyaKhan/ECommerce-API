const {
  CreateCartService,
  ReadCartService,
  RemoveCartService,
  UpdateCartService,
} = require("../service/CartService");

const CreateCart = async (req, res) => {
  let result = await CreateCartService(req);
  res.json(result);
};

const ReadCartList = async (req, res) => {
  let result = await ReadCartService(req);
  res.json(result);
};

const UpdateCart = async (req, res) => {
  let result = await UpdateCartService(req);
  res.json(result);
};

const RemoveCart = async (req, res) => {
  let result = await RemoveCartService(req);
  res.json(result);
};

module.exports = { CreateCart, ReadCartList, UpdateCart, RemoveCart };
