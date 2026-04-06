const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params : {
        folder: "school_user_images_folder",
        allowed_formats: ["jpeg", "jpg", "png", "webp"],
    },
});

const uploadUserImage = multer({ storage });

module.exports = uploadUserImage;