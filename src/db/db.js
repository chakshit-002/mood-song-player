const mongoose = require("mongoose");

function connectDB(){
    mongoose.connect(process.env.MONGODB_URL).then(()=>{
        console.log("Connected Successfully to Database");
    })
    .catch((err)=>{
        console.log("Error occurred",err)
    })
}

module.exports = connectDB