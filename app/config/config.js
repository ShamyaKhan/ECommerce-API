require("dotenv").config();

const PORT = Number(process.env.PORT);
const DATABASE_URL = process.env.DATABASE_URL;
const JWT_SIGNATURE = process.env.JWT_SIGNATURE;
const JWT_EXPIRE_TIME = Number(process.env.JWT_EXPIRE_TIME);
const EMAIL_HOST = process.env.EMAIL_HOST;
const EMAIL_PORT = Number(process.env.EMAIL_PORT);
const EMAIL_SECURITY = process.env.EMAIL_SECURITY === "true";
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
const EMAIL_UNAUTH = process.env.EMAIL_UNAUTH === "true";
const WEB_CACHE = process.env.WEB_CACHE === "true";
const MAX_JSON_SIZE = process.env.MAX_JSON_SIZE;
const URL_ENCODE = process.env.URL_ENCODE === "true";
const REQUEST_TIME = Number(process.env.REQUEST_TIME);
const REQUEST_NUMBER = Number(process.env.REQUEST_NUMBER);

module.exports = {
  PORT,
  DATABASE_URL,
  JWT_SIGNATURE,
  JWT_EXPIRE_TIME,
  EMAIL_HOST,
  EMAIL_PORT,
  EMAIL_SECURITY,
  EMAIL_USER,
  EMAIL_PASSWORD,
  EMAIL_UNAUTH,
  WEB_CACHE,
  MAX_JSON_SIZE,
  URL_ENCODE,
  REQUEST_TIME,
  REQUEST_NUMBER,
};
