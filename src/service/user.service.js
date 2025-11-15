const {
  registerUserRepo,
  getAllUserRepo,
  loginUserRepo,
  deleteUserRepo,
} = require("../repository/user.repository.js");
exports.registerUserService = async (data) => {
  try {
    return await registerUserRepo(data);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getAllUserService = async (data) => {
  try {
    return await getAllUserRepo(data);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.loginUserService = async (email, password) => {
  try {
    const user = await loginUserRepo(email);
    if (!user) {
      throw new Error("User not Found");
    }
    if (password != user.password) {
      throw new Error("Invalid Password");
    }
    return user;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteUserService=async(id)=>{
    return await deleteUserRepo(id)
}