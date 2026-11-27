// Config/cloudinary.js
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.cloudinary_Name,
    api_key: process.env.cloudinary_Api_key,
    api_secret: process.env.cloudinary_secret_key,
});

export default cloudinary;