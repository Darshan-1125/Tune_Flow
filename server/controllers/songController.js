const Song = require("../models/Song");
const mm = require("music-metadata");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

// GET ALL SONGS
const getSongs = async (req, res) => {
  try {
    const songs = await Song.find();

    res.status(200).json(songs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPLOAD SONG

const uploadSong = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    let coverPath = "";

    try {
      const metadata = await mm.parseFile(req.file.path);

      console.log("========== METADATA ==========");
console.log(metadata.common);

console.log("Pictures:", metadata.common.picture);
console.log(
  "Picture Count:",
  metadata.common.picture
    ? metadata.common.picture.length
    : 0
);

      if (
        metadata.common.picture &&
        metadata.common.picture.length > 0
      ) {
        const picture = metadata.common.picture[0];

        const coverName =
          Date.now() + ".jpg";

        const coverFullPath = path.join(
          __dirname,
          "..",
          "uploads",
          "covers",
          coverName
        );

        await sharp(picture.data)
          .jpeg()
          .toFile(coverFullPath);

        coverPath = `/uploads/covers/${coverName}`;
      }
    } catch (err) {
      console.log("No embedded artwork.");
    }

    const song = await Song.create({
      title:
        req.body.title ||
        req.file.originalname.replace(".mp3", ""),

      artist:
        req.body.artist ||
        "Unknown Artist",

      album:
        req.body.album ||
        "Unknown Album",

      duration: 0,

      fileName: req.file.filename,

      filePath: `/uploads/${req.file.filename}`,

      fileSize: req.file.size,

      coverPath,
    });

    res.status(201).json(song);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// DELETE song
const deleteSong = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);

    if (!song) {
      return res.status(404).json({
        message: "Song not found",
      });
    }

    const songFile = path.join(
      __dirname,
      "..",
      song.filePath
    );
    
    if (fs.existsSync(songFile)) {
      fs.unlinkSync(songFile);
    }
    
    if (song.coverPath) {
      const coverFile = path.join(
        __dirname,
        "..",
        song.coverPath
      );
    
      if (fs.existsSync(coverFile)) {
        fs.unlinkSync(coverFile);
      }
    }


    await Song.findByIdAndDelete(req.params.id);

    res.json({
      message: "Song deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
    getSongs,
    uploadSong,
    deleteSong,
};