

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


async function deleteOnCloudinary(url){
    const public_id=url.split("/").pop().split(".").shift();
    try{
        await cloudinary.uploader.destroy(public_id); // deleting though public id at the end of url.jpg or url=ihi/public_id.extention
        console.log("file deleted ",public_id);
    }
    catch(e){
        console.log("Cloudinary delete error:",e);
    }
}

export {uploadOnCloudinary,deleteOnCloudinary};
