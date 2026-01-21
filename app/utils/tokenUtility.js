const jwt = require("jsonwebtoken");
const { JWT_SIGNATURE, JWT_EXPIRE_TIME } = require("../config/config");

const TokenEncode = (email, userId) => {
  const PAYLOAD = { email, userId };
  return jwt.sign(PAYLOAD, JWT_SIGNATURE, { expiresIn: JWT_EXPIRE_TIME });
};

const TokenDecode = (token) => {
  try {
    return jwt.verify(token, JWT_SIGNATURE);
  } catch (err) {
    return null;
  }
};

module.exports = { TokenEncode, TokenDecode };
