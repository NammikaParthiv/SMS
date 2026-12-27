import multer from "multer";
import { cloudinaryStorage } from "../utils/cloudinaryStorage.js";

export default multer({
  storage: cloudinaryStorage("submissions"),
  fileFilter: (req, file, cb) => {
    if (["application/pdf", "image/png", "image/jpeg"].includes(file.mimetype)) return cb(null, true);
    cb(new Error("Only PDF, PNG and JPG files are allowed"));
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});
