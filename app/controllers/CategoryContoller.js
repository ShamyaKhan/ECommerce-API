const { CategoryListService } = require("../service/ProductServices");

const CategoryList = async (req, res) => {
  let result = await CategoryListService();
  res.json(result);
};

module.exports = { CategoryList };
