const express = require('express')
const multer = require('multer');
const uploadFile = require('../service/storage.service');
const router = express.Router();
const songModel = require("../model/song.model")

const upload = multer({ storage: multer.memoryStorage() });  // combination of file , file-data mei send  krne ke liye multer use

//same name of file
router.post('/myMoodSong', upload.single("songFile"), async (req, res) => {
    console.log(req.body);
    console.log(req.file);
    const fileData = await uploadFile(req.file,req.body.songName);
    const song = await songModel.create({
        songName: req.body.songName,
        singerName: req.body.singerName,
        moodName: req.body.moodName,
        songFile: req.file.path  // yeh DB me save hoga
    });
    res.status(201).json({
        message: 'Song Created Successfully',
        song: song
    })
})// ab data req.body vala show hone lgg jaega 

router.get('/myMoodSong', async (req, res) => {
    const { moodName } = req.query;
    const songs = await songModel.find({
       moodName:moodName
    })

    res.status(200).json({
        message: "songs fetched successfully",
        songs
    })
})



module.exports = router;