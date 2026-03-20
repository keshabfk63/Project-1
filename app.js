require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
const mongoose = require("mongoose");

const authRoute = require("./Routes/authRouters");

//Mongoose connection
mongoose
  .connect(process.env.mongooseDb, {})
  .then(() => {
    console.log("Mongodb connection sucessfull!!");
  })
  .catch((e) => {
    console.log("error occured,", e);
  });

//including routers

app.use("/", authRoute);

// server
app.listen(3000, () => {
  console.log("Server started sucessfully!!!");
});
