const {
  CreateWishService,
  RemoveWishListService,
  ReadWishListService,
} = require("../service/WishService");

const CreateWish = async (req, res) => {
  let result = await CreateWishService(req);
  res.json(result);
};

const RemoveWish = async (req, res) => {
  let result = await RemoveWishListService(req);
  res.json(result);
};

const ReadWishList = async (req, res) => {
  let result = await ReadWishListService(req);
  res.json(result);
};

module.exports = { CreateWish, RemoveWish, ReadWishList };
