import multer from "multer";
import { cloudinaryStorage } from "../utils/cloudinaryStorage.js";

export default multer({
  storage: cloudinaryStorage("notes"),
  fileFilter: (req, file, cb) => {
    if (["application/pdf", "image/png", "image/jpeg", "image/webp"].includes(file.mimetype)) return cb(null, true);
    cb(new Error("Only PDF, PNG, JPG and WEBP files are allowed"));
  },
});
