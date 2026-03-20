const User = require("../Models/usermodel");
const { validationResult } = require("express-validator");

//Adding user
const addUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "400",
        message: "Error",
        errors: errors.array(),
      });
    }
    const { name, email, phone } = req.body;
    const user = new User({
      name,
      email,
      phone,
    });
    const userData = await user.save();
    return res.status(200).json({
      status: "200",
      message: "User added sucessfully!!!",
      userData,
    });
  } catch (e) {
    return res.status(400).json({
      status: "Error",
      message: e.message,
    });
  }
};

//Get user
const getUser = async (req, res) => {
  try {
    const userData = await User.find();
    return res.status(200).json({
      data: userData,
    });
  } catch (e) {
    return res.status(500).json({
      error: e.message,
    });
  }
};
//Update user

const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, email, phone } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, email, phone },
      { new: true, runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "Sucessfully updated!!!",
      data: updatedUser,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      error: e.message,
    });
  }
};
//Delete user
const deleteUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const deleteUser = await User.findByIdAndDelete(userId);
    if (!deleteUser) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "Sucessfully deleted!!!",
      data: deleteUser,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      error: e.message,
    });
  }
};

module.exports = { addUser, getUser, updateUser, deleteUser };
