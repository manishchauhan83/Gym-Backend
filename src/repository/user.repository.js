const User = require("../model/user.model.js");

exports.registerUserRepo = async (user) => {
  try {
    return await User.create(user);
  } catch (error) {
    throw new Error(error.message);
  }
};
exports.getAllUserRepo = async () => {
  try {
    return await User.find();
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.loginUserRepo = async (email) => {
  try {
    return await User.findOne({ email });
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteUserRepo=async(id)=>{
    return await User.findByIdAndDelete(id)
}