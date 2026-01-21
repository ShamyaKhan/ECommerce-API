const { TokenDecode } = require("../utils/tokenUtility");

const Auth = (req, res, next) => {
  let token = req.headers["token"];

  let decoded = TokenDecode(token);

  if (decoded === null) {
    return res.status(401).json({ status: "Failed", message: "Unauthorized" });
  }

  let { email, userId } = decoded;

  req.headers["email"] = email;
  req.headers["userId"] = userId;

  next();
};

module.exports = Auth;
