const express = require("express");
const router = express.Router();

const {registerUserController,getAllUserController, loginUserController, deleteUserController} = require("../controller/user.controller.js");

router.post("/user/register",registerUserController);
router.get("/user/get-all-users",getAllUserController);
router.post("/user/login",loginUserController)
router.delete("/user/:id/delete",deleteUserController)

module.exports = router;
