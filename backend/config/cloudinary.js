import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';

const uploadOnCloudinary = async (filePath) => {
    try {
        if(!filePath){
            return null
        }
        if (!process.env.CLOUDINARY_NAME || !process.env.CLOUDINARY_API_KEY) {
            console.warn("Cloudinary not configured. Using local public file fallback.");
            const fileName = path.basename(filePath);
            return `http://localhost:4000/public/${fileName}`;
        }
        cloudinary.config({ 
            cloud_name: process.env.CLOUDINARY_NAME, 
            api_key: process.env.CLOUDINARY_API_KEY , 
            api_secret: process.env.CLOUDINARY_API_SECRET 
        });
        const uploadResult = await cloudinary.uploader.upload(filePath)
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
        }
        return uploadResult.secure_url
    } catch (error) {
        if (filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
        }
        console.log("Cloudinary upload failed:", error);
        return "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400'><rect width='300' height='400' fill='%232a2a2a'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23ffffff'>Placeholder Image</text></svg>";
    }
}
export default uploadOnCloudinary