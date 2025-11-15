const mongoose = require("mongoose");
const connectdb=()=>{
    try {
      mongoose.connect("mongodb+srv://manishchauhan8355_db_user:Ig3hXgnp21B0AYCM@cluster0.czwpeag.mongodb.net/?appName=Cluster0");
      console.log("mongodb connected");
    } catch (error) {
      throw  new Error(error.message); 
    }
}
module.exports = connectdb;  