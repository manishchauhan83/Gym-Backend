const {registerUserService,getAllUserService, loginUserService, deleteUserService} = require("../service/user.service.js")
exports.registerUserController=async(req, res)=>{
    try {
       const User= await registerUserService(req.body)
       return res.status(201).json({
        message:"user registered ",
        data:User
       })
    } catch (error) {
       return res.status(500).json({
        message:error.message
       })
    }
}

exports.getAllUserController=async(req, res)=>{
    try {
       const User= await getAllUserService()
       return res.status(200).json({
        message:"user fetched",
        data:User
       })
    } catch (error) {
       return res.status(500).json({
        message:error.message
       })
    }
}
exports.loginUserController=async(req, res)=>{
    try {
       const {email,password}=req.body
       if(!email && !password){
            return res.status(400).json({
            message:"Email And Password Require for User Login"
        })
       }
       const vivek =await loginUserService(email,password);
       return res.status(200).json({
        message:"user loged in",
        data:vivek
       })
    } catch (error) {
       return res.status(500).json({
        message:error.message
       })
    }
}
exports.deleteUserController=async(req,res)=>{
    try {
       const User= await deleteUserService(req.params.id)
       return res.status(200).json({
        message:"user deleted",
        data:User
       })
    } catch (error) {
       return res.status(500).json({
        message:error.message
       })
    }
    
}