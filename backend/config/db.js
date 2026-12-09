import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

const connectDb = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }
    try {
        const url = process.env.MONGODB_URL;
        if (!url) {
            throw new Error("MONGODB_URL environment variable is not set");
        }
        console.log("Connecting to MongoDB database...");
        await mongoose.connect(url, {
            serverSelectionTimeoutMS: 5000
        });
        console.log("DB connected successfully");
    } catch (error) {
        console.warn("⚠️ Failed to connect to MongoDB database. Error:", error.message);
        if (mongoServer) {
            console.log("In-memory MongoDB server is already initialized.");
            return;
        }
        console.log("Falling back to local in-memory MongoDB server for development...");
        try {
            mongoServer = await MongoMemoryServer.create();
            const uri = mongoServer.getUri();
            await mongoose.connect(uri);
            console.log("✅ In-memory MongoDB connected successfully!");
        } catch (memError) {
            console.error("❌ Failed to start in-memory MongoDB:", memError);
            throw memError;
        }
    }
}
export default connectDb