const mongoose = require("mongoose");
const Brand = require("../models/Brand");
const Category = require("../models/Category");
const Product = require("../models/Product");
const ProductSlider = require("../models/ProductSlider");
const Review = require("../models/Review");

const ObjectId = mongoose.Types.ObjectId;

const BrandListService = async () => {
  try {
    let brand = await Brand.find();
    return { status: "Success", data: brand };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const CategoryListService = async () => {
  try {
    let category = await Category.find();
    return { status: "Success", data: category };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const SliderListService = async () => {
  try {
    let productSlider = await ProductSlider.find();
    return { status: "Success", data: productSlider };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ListByBrandService = async (req) => {
  try {
    let brandID = new ObjectId(req.params.brandID);
    let matchStage = { $match: { brandID: brandID } };

    let joinWithBrandStage = {
      $lookup: {
        from: "brands",
        localField: "brandID",
        foreignField: "_id",
        as: "brand",
      },
    };

    let joinWithCategoryStage = {
      $lookup: {
        from: "categories",
        localField: "categoryID",
        foreignField: "_id",
        as: "category",
      },
    };

    let unwindBrandStage = { $unwind: "$brand" };

    let unwindCategoryStage = { $unwind: "$category" };

    let projectionStage = {
      $project: {
        "brand._id": 0,
        "category._id": 0,
        categoryID: 0,
        brandID: 0,
      },
    };

    let data = await Product.aggregate([
      matchStage,
      joinWithBrandStage,
      joinWithCategoryStage,
      unwindBrandStage,
      unwindCategoryStage,
      projectionStage,
    ]);

    return { status: "Success", data };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ListByCategoryService = async (req) => {
  try {
    let categoryID = new ObjectId(req.params.categoryID);
    let matchStage = { $match: { categoryID: categoryID } };

    let joinWithBrandStage = {
      $lookup: {
        from: "brands",
        localField: "brandID",
        foreignField: "_id",
        as: "brand",
      },
    };

    let joinWithCategoryStage = {
      $lookup: {
        from: "categories",
        localField: "categoryID",
        foreignField: "_id",
        as: "category",
      },
    };

    let unwindBrandStage = { $unwind: "$brand" };

    let unwindCategoryStage = { $unwind: "$category" };

    let projectionStage = {
      $project: {
        "brand._id": 0,
        "category._id": 0,
        categoryID: 0,
        brandID: 0,
      },
    };

    let data = await Product.aggregate([
      matchStage,
      joinWithBrandStage,
      joinWithCategoryStage,
      unwindBrandStage,
      unwindCategoryStage,
      projectionStage,
    ]);

    return { status: "Success", data };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ListByRemarkService = async (req) => {
  try {
    let remark = req.params.remark;
    let matchStage = { $match: { remark: remark } };

    let joinWithBrandStage = {
      $lookup: {
        from: "brands",
        localField: "brandID",
        foreignField: "_id",
        as: "brand",
      },
    };

    let joinWithCategoryStage = {
      $lookup: {
        from: "categories",
        localField: "categoryID",
        foreignField: "_id",
        as: "category",
      },
    };

    let unwindBrandStage = { $unwind: "$brand" };

    let unwindCategoryStage = { $unwind: "$category" };

    let projectionStage = {
      $project: {
        "brand._id": 0,
        "category._id": 0,
        categoryID: 0,
        brandID: 0,
      },
    };

    let data = await Product.aggregate([
      matchStage,
      joinWithBrandStage,
      joinWithCategoryStage,
      unwindBrandStage,
      unwindCategoryStage,
      projectionStage,
    ]);

    return { status: "Success", data };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ListByKeywordService = async (req) => {
  try {
    let keyword = req.params.keyword;
    let regex = { $regex: keyword, $options: "i" };
    let searchParams = [{ title: regex }, { shortDesc: regex }];
    let searchQuery = { $or: searchParams };
    let matchStage = { $match: searchQuery };

    let joinWithBrandStage = {
      $lookup: {
        from: "brands",
        localField: "brandID",
        foreignField: "_id",
        as: "brand",
      },
    };

    let joinWithCategoryStage = {
      $lookup: {
        from: "categories",
        localField: "categoryID",
        foreignField: "_id",
        as: "category",
      },
    };

    let unwindBrandStage = { $unwind: "$brand" };

    let unwindCategoryStage = { $unwind: "$category" };

    let projectionStage = {
      $project: {
        "brand._id": 0,
        "category._id": 0,
        categoryID: 0,
        brandID: 0,
      },
    };

    let data = await Product.aggregate([
      matchStage,
      joinWithBrandStage,
      joinWithCategoryStage,
      unwindBrandStage,
      unwindCategoryStage,
      projectionStage,
    ]);

    return { status: "Success", data };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ProductDetailsService = async (req) => {
  try {
    let productID = new ObjectId(req.params.productID);
    let matchStage = { $match: { _id: productID } };

    let joinWithBrandStage = {
      $lookup: {
        from: "brands",
        localField: "brandID",
        foreignField: "_id",
        as: "brand",
      },
    };

    let joinWithCategoryStage = {
      $lookup: {
        from: "categories",
        localField: "categoryID",
        foreignField: "_id",
        as: "category",
      },
    };

    let joinWithDetailsStage = {
      $lookup: {
        from: "productdetails",
        localField: "_id",
        foreignField: "productID",
        as: "details",
      },
    };

    let unwindBrandStage = { $unwind: "$brand" };

    let unwindCategoryStage = { $unwind: "$category" };

    let unwindDetailsStage = { $unwind: "$details" };

    let projectionStage = {
      $project: {
        "brand._id": 0,
        "category._id": 0,
        categoryID: 0,
        brandID: 0,
      },
    };

    let data = await Product.aggregate([
      matchStage,
      joinWithBrandStage,
      joinWithCategoryStage,
      joinWithDetailsStage,
      unwindBrandStage,
      unwindCategoryStage,
      unwindDetailsStage,
      projectionStage,
    ]);

    return { status: "Success", data };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ReviewListService = async (req) => {
  try {
    let productID = new ObjectId(req.params.productID);
    let matchStage = { $match: { productID: productID } };

    let joinWithProfileStage = {
      $lookup: {
        from: "profiles",
        localField: "userID",
        foreignField: "userID",
        as: "profile",
      },
    };

    let unwindProfileStage = { $unwind: "$profile" };

    let projectionStage = {
      $project: { des: 1, rating: 1, "profile.cus_name": 1 },
    };

    let reviews = await Review.aggregate([
      matchStage,
      joinWithProfileStage,
      unwindProfileStage,
      projectionStage,
    ]);

    return { status: "Success", data: reviews };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

module.exports = {
  BrandListService,
  CategoryListService,
  SliderListService,
  ListByBrandService,
  ListByCategoryService,
  ListByRemarkService,
  ListByKeywordService,
  ProductDetailsService,
  ReviewListService,
};
