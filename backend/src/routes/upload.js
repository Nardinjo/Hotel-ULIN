const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const storage = multer.diskStorage({
    destination(req, file, cb) {

        if (file.fieldname === "logo") {
            cb(null, "uploads/logos");
        } else if (file.fieldname === "wallpaper") {
            cb(null, "uploads/wallpapers");
        } else {
            cb(null, "uploads/bootvideos");
        }

    },

    filename(req, file, cb) {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    }
});

const upload = multer({ storage });

router.post(
    "/branding",
    upload.fields([
        { name: "logo", maxCount: 1 },
        { name: "wallpaper", maxCount: 1 },
        { name: "bootvideo", maxCount: 1 }
    ]),
    (req, res) => {

        res.json({
            success: true,
            files: req.files
        });

    }
);

module.exports = router;
