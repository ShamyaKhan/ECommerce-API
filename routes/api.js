const UserController = require("../app/controllers/UserController");
const BrandController = require("../app/controllers/BrandController");
const CartListController = require("../app/controllers/CartListController");
const CategoryController = require("../app/controllers/CategoryContoller");
const WishListController = require("../app/controllers/WishListController");
const InvoiceController = require("../app/controllers/InvoiceController");
const ProductController = require("../app/controllers/ProductController");

const express = require("express");
const Auth = require("../app/middlewares/Auth");

const router = express.Router();

// User
router.post("/login", UserController.Login);

router.post("/verify-login", UserController.VerifyLogin);

router.post("/create-user-profile", Auth, UserController.CreateUserProfile);

router.post("/update-user-profile", Auth, UserController.UpdateUserProfile);

router.get("/read-user-profile", Auth, UserController.ReadUserProfile);

// Brand
router.get("/brand-list", BrandController.BrandList);

//Category
router.get("/category-list", CategoryController.CategoryList);

// Cart
router.post("/create-cart", Auth, CartListController.CreateCart);

router.get("/read-cart-list", Auth, CartListController.ReadCartList);

router.post("/update-cart", Auth, CartListController.UpdateCart);

router.post("/remove-cart", Auth, CartListController.RemoveCart);

// WishList
router.post("/create-wish", Auth, WishListController.CreateWish);

router.get("/read-wish-list", Auth, WishListController.ReadWishList);

router.post("/remove-wish", Auth, WishListController.RemoveWish);

// Product
router.get("/product-list-by-slider", ProductController.ProductListBySlider);

router.get(
  "/product-list-by-category/:categoryID",
  ProductController.ProductListByCategory,
);

router.get(
  "/product-list-by-remark/:remark",
  ProductController.ProductListByRemark,
);

router.get(
  "/product-list-by-brand/:brandID",
  ProductController.ProductListByBrand,
);

router.get(
  "/product-details-by-id/:productID",
  ProductController.ProductDetailsById,
);

router.get(
  "/product-list-by-keyword/:keyword",
  ProductController.ProductListByKeyword,
);

router.get(
  "/product-review-list-by-id/:productID",
  ProductController.ProductReviewListById,
);

router.post("/create-product-review", Auth, UserController.CreateProductReview);

router.post("/update-product-review", Auth, UserController.UpdateProductReview);

// Invoice
router.post("/create-invoice", InvoiceController.CreateInvoice);

router.get("/read-invoice-list", InvoiceController.ReadInvoiceList);

router.get("/read-invoice-details", InvoiceController.ReadInvoiceDetails);

module.exports = router;
