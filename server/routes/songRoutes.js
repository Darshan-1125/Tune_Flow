const express = require("express");

const router = express.Router();

const upload = require("../config/multer");


const {
  getSongs,
  uploadSong,
  deleteSong,
} = require("../controllers/songController");

router.get("/", getSongs);
router.delete("/:id", deleteSong);

router.post(
  "/upload",
  upload.single("song"),
  uploadSong
);

module.exports = router;