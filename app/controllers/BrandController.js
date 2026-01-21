const { BrandListService } = require("../service/ProductServices");

const BrandList = async (req, res) => {
  let result = await BrandListService();
  res.json(result);
};

module.exports = { BrandList };
