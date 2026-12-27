import { randomUUID } from "node:crypto";
import path from "node:path";
import cloudinaryPackage from "cloudinary";

const cloudinary = cloudinaryPackage.v2;

function configureCloudinary() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error("Cloudinary is not configured");
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
}

// Multer parses multipart requests and streams each file directly to Cloudinary.
export function cloudinaryStorage(folder) {
  return {
    _handleFile(req, file, callback) {
      try {
        configureCloudinary();
        const resourceType = file.mimetype === "application/pdf" ? "raw" : "image";
        const extension = resourceType === "raw" ? path.extname(file.originalname).toLowerCase() || ".pdf" : "";
        const upload = cloudinary.uploader.upload_stream({
          folder: `pyramid-school/${folder}`,
          public_id: randomUUID() + extension,
          resource_type: resourceType,
        }, (error, result) => {
          if (error) return callback(error);
          callback(null, {
            path: result.secure_url,
            filename: result.public_id,
            publicId: result.public_id,
            resourceType: result.resource_type,
          });
        });
        file.stream.pipe(upload);
      } catch (error) {
        callback(error);
      }
    },
    _removeFile(req, file, callback) {
      if (!file.publicId) return callback(null);
      try {
        configureCloudinary();
        cloudinary.uploader.destroy(file.publicId, { resource_type: file.resourceType || "image" })
          .then(() => callback(null), callback);
      } catch (error) {
        callback(error);
      }
    },
  };
}

export async function deleteCloudinaryFile(publicId, resourceType) {
  if (!publicId) return;
  configureCloudinary();
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType || "image" });
}
