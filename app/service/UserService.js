const SendEmail = require("../utils/emailUtility");
const User = require("../models/User");
const { TokenEncode } = require("../utils/tokenUtility");
const Profile = require("../models/Profile");

const LoginService = async (req) => {
  try {
    let { email } = req.body;

    let code = Math.floor(Math.random() * 900000 + 10000);

    let emailText = `Your verification code is ${code}`;

    let emailSubject = "Email Verification";

    //await SendEmail(email, emailText, emailSubject);

    await User.updateOne(
      { email: email },
      { $set: { otp: code } },
      { upsert: true },
    );

    return {
      status: "Success",
      message: "6 digit OTP has been sent successfully",
    };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const VerifyLoginService = async (req) => {
  try {
    let { email, otp } = req.body;

    let total = await User.find({ email, otp });

    if (total.length === 1) {
      let userId = await User.find({ email, otp }).select("_id");

      let token = TokenEncode(email, userId[0]["_id"].toString());

      await User.updateOne({ email: email }, { $set: { otp: "0" } });

      return { status: "Success", message: "Valid OTP", token };
    } else {
      return { status: "Failed", message: "Invalid OTP" };
    }
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const CreateUserProfileService = async (req) => {
  try {
    let userId = req.headers["userId"];

    req.body["userId"] = userId;

    await Profile.updateOne(
      { userID: userId },
      { $set: req.body },
      { upsert: true },
    );

    return { status: "Success", message: "Profile saved successfully" };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const UpdateUserProfileService = async (req) => {
  try {
    let userId = req.headers["userId"];

    req.body["userId"] = userId;

    await Profile.updateOne(
      { userID: userId },
      { $set: req.body },
      { upsert: true },
    );

    return { status: "Success", message: "Profile saved successfully" };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

const ReadUserProfileService = async (req) => {
  try {
    let userId = req.headers["userId"];

    let profile = await Profile.find({ userID: userId });
    return { status: "Success", data: profile };
  } catch (err) {
    return { status: "Error", data: err.message };
  }
};

module.exports = {
  LoginService,
  VerifyLoginService,
  CreateUserProfileService,
  UpdateUserProfileService,
  ReadUserProfileService,
};
