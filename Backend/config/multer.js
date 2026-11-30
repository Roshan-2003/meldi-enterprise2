
const multer = require("multer");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const UPLOAD_DIR = path.join(__dirname, "../uploads");

const imageExtensions = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    fs.mkdir(UPLOAD_DIR, { recursive: true }, (error) => {
      callback(error, UPLOAD_DIR);
    });
  },

  filename: (_req, file, callback) => {
    const extension = imageExtensions[file.mimetype];

    callback(
      null,
      `${crypto.randomUUID()}${extension}`
    );
  },
});

const imageUpload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 8,
  },

  fileFilter: (_req, file, callback) => {
    if (!imageExtensions[file.mimetype]) {
      return callback(
        new Error("Only JPG, PNG, WEBP, and GIF images are supported.")
      );
    }

    callback(null, true);
  },
});

module.exports = imageUpload;
