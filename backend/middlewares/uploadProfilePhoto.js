import multer from "multer";
import { cloudinaryStorage } from "../utils/cloudinaryStorage.js";

export default multer({
  storage: cloudinaryStorage("profiles"),
  fileFilter: (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/webp", "image/jpg"].includes(file.mimetype)) return cb(null, true);
    cb(new Error("Only image formats are allowed"));
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});
