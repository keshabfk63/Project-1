const express = require("express");
const router = express.Router();
const validate = require("../Helpers/authHelper");
const authControl = require("../Controllers/authController");

router.post("/addUser", validate.userValidate, authControl.addUser);

router.get("/getUser", authControl.getUser);

router.put("/updateUser/:id", validate.updateValidate, authControl.updateUser);

router.delete("/deleteUser/:id", authControl.deleteUser);

module.exports = router;
