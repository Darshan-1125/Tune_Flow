const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    artist: {
      type: String,
      default: "Unknown Artist",
    },

    album: {
      type: String,
      default: "Unknown Album",
    },

    duration: {
      type: Number,
      default: 0,
    },

    fileName: {
      type: String,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      default: 0,
    },

    coverPath: {
      type: String,
      default: "",
    },
    
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Song", songSchema);