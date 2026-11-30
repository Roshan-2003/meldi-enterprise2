
const fs = require("node:fs");
const path = require("node:path");

const UPLOAD_DIR = path.join(__dirname, "../uploads");
const removeUploadedFiles = (files = []) => {
  files.forEach((file) => {
    try {
      fs.unlinkSync(file.path);
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error("Failed to remove uploaded file:", error);
      }
    }
  });
};

const removeProductImages = (images = []) => {
  const files = images
    .filter(
      (image) => typeof image === "string" && image.startsWith("/uploads/")
    )
    .map((image) => ({
      path: path.join(UPLOAD_DIR, path.basename(image)),
    }));

  removeUploadedFiles(files);
};

module.exports = { removeUploadedFiles, removeProductImages };
