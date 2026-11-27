// Config/multer.js
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/Cloudinary.js";

// Cloudinary storage setup
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "TimeHub_Images", // folder name in Cloudinary
    allowed_formats: ["jpg", "jpeg", "png","webp"],
  },
});

const upload = multer({ storage });

export default upload; 