const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/merncrudtask",{}).then(()=>{
    console.log("Connected to the Database Successfully....");
    
})

const mongodbformat = new mongoose.Schema({
    myname : String,
    mynumber : Number,
    myemail : String
})

const mongodbexports = new mongoose.model("collectionname", mongodbformat)

module.exports = mongodbexports