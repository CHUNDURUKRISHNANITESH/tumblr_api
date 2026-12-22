const User = require("../Model/UserModel");

exports.createUser = async (req, res) => {
  try {
    const { id, name, image } = req.body;

    const existingUser = await User.findOne({ id });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const data = await User.create({
      id,
      name,
      image,
    });

    res.status(201).json({
      success: true,
      message: "User Created Successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { id } = req.query;

    let data;

    if (id) {
      data = await User.findOne({ id });
    } else {
      data = await User.find();
    }

    res.status(200).json({
      success: true,
      count: Array.isArray(data) ? data.length : 1,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.createBulkUsers = async (req, res) => {
  try {
    const users = req.body;

    const data = await User.insertMany(users);

    res.status(201).json({
      success: true,
      message: "Users inserted successfully",
      count: data.length,
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

exports.getUserById = async (req, res) => {
  try {

    const { id } = req.params;

    const data = await User.findOne({ id });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

exports.updateUser = async (req, res) => {

  try {

    const { id } = req.params;

    const { name, image } = req.body;

    const data = await User.findOneAndUpdate(
      { id },
      {
        name,
        image,
      },
      {
        new: true,
      }
    );

    if (!data) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }

    res.status(200).json({
      success: true,
      message: "User Updated Successfully",
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

exports.deleteUser = async (req, res) => {

  try {

    const { id } = req.params;

    const data = await User.findOneAndDelete({ id });

    if (!data) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }

    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};