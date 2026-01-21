const {
  CreateReviewService,
  UpdateReviewService,
} = require("../service/ReviewService");
const {
  LoginService,
  VerifyLoginService,
  UpdateUserProfileService,
  CreateUserProfileService,
  ReadUserProfileService,
} = require("../service/UserService");

const Login = async (req, res) => {
  let result = await LoginService(req);
  res.json(result);
};

const VerifyLogin = async (req, res) => {
  let result = await VerifyLoginService(req);
  res.json(result);
};

const CreateUserProfile = async (req, res) => {
  let result = await CreateUserProfileService(req);
  res.json(result);
};

const UpdateUserProfile = async (req, res) => {
  let result = await UpdateUserProfileService(req);
  res.json(result);
};

const ReadUserProfile = async (req, res) => {
  let result = await ReadUserProfileService(req);
  res.json(result);
};

const CreateProductReview = async (req, res) => {
  let result = await CreateReviewService(req);
  res.json(result);
};

const UpdateProductReview = async (req, res) => {
  let result = await UpdateReviewService(req);
  res.json(result);
};

module.exports = {
  Login,
  VerifyLogin,
  CreateUserProfile,
  UpdateUserProfile,
  ReadUserProfile,
  CreateProductReview,
  UpdateProductReview,
};
