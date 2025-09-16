const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
    songName: String,
    singerName : String,
    moodName:String,
    songFile : String,
},{
    timestamps:true
});

const songModel = mongoose.model('song',songSchema);

module.exports = songModel;
