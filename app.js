const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const mongoose = require("mongoose");
const router = require("./routes/api");
const {
  MAX_JSON_SIZE,
  URL_ENCODE,
  REQUEST_TIME,
  REQUEST_NUMBER,
  WEB_CACHE,
  DATABASE_URL,
  PORT,
} = require("./app/config/config");

const app = express();

app.use(cors());
app.use(express.json({ limit: MAX_JSON_SIZE }));
app.use(express.urlencoded({ extended: URL_ENCODE }));
app.use(helmet());

const limiter = rateLimit({ windowMs: REQUEST_TIME, max: REQUEST_NUMBER });
app.use(limiter);

app.set("etag", WEB_CACHE);

mongoose
  .connect(DATABASE_URL, { autoIndex: true })
  .then(() => {
    console.log("Connected to Database Successfully!");
  })
  .catch((err) => {
    console.log("Could not connect to Database!");
  });

app.use("/api", router);

app.listen(PORT, () => {
  console.log("Listening on port:", PORT);
});
