// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// const songDir = "uploads/songs";
// const coverDir = "uploads/covers";

// if (!fs.existsSync(songDir)) fs.mkdirSync(songDir, { recursive: true });
// if (!fs.existsSync(coverDir)) fs.mkdirSync(coverDir, { recursive: true });

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     if (file.fieldname === "song") {
//       cb(null, songDir);
//     } else if (file.fieldname === "cover") {
//       cb(null, coverDir);
//     }
//   },

//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// module.exports = multer({ storage });

const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

module.exports = multer({ storage });