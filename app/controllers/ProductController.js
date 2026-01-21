const {
  SliderListService,
  ListByBrandService,
  ListByCategoryService,
  ListByRemarkService,
  ProductDetailsService,
  ListByKeywordService,
  ReviewListService,
} = require("../service/ProductServices");

const ProductListBySlider = async (req, res) => {
  let result = await SliderListService();
  res.json(result);
};

const ProductListByBrand = async (req, res) => {
  let result = await ListByBrandService(req);
  res.json(result);
};

const ProductListByCategory = async (req, res) => {
  let result = await ListByCategoryService(req);
  res.json(result);
};

const ProductListByKeyword = async (req, res) => {
  let result = await ListByKeywordService(req);
  res.json(result);
};

const ProductListByRemark = async (req, res) => {
  let result = await ListByRemarkService(req);
  res.json(result);
};

const ProductDetailsById = async (req, res) => {
  let result = await ProductDetailsService(req);
  res.json(result);
};

const ProductReviewListById = async (req, res) => {
  let result = await ReviewListService(req);
  res.json(result);
};

module.exports = {
  ProductListBySlider,
  ProductListByBrand,
  ProductListByCategory,
  ProductListByKeyword,
  ProductListByRemark,
  ProductDetailsById,
  ProductReviewListById,
};
