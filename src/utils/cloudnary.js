import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
});

async function uploadOnCloudinary(localFilePath) {
    try {
        if (!localFilePath) return null;

        const uploadResult = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        });

        console.log("file uploaded ", uploadResult);

        // delete file from local server
        fs.unlinkSync(localFilePath);

        return uploadResult;

    } catch (err) {
        console.log("Cloudinary upload error:", err);

        // if upload fails, still delete the temp file
        if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);

        return null;
    }
}

export default uploadOnCloudinary;
