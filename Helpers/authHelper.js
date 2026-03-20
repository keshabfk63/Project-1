const { check } = require("express-validator");
exports.userValidate = [
  check("name", "name is required").not().isEmpty(),
  check("email", "email is required").not().isEmpty(),
  check("phone", "phone is required").not().isEmpty(),
];

exports.updateValidate = [
  check("name", "name is required").not().isEmpty(),
  check("email", "email is required").not().isEmpty(),
  check("phone", "phone is required").not().isEmpty(),
];
