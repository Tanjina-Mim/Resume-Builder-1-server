import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("Database connected successfully");
        });

        let mongodbURI = process.env.MONGODB_URI;
        const projectName = "resume-builder";

        if (!mongodbURI) {
            throw new Error("MONGODB_URI environment variable not set");
        }

        // Remove trailing slash ONLY if it exists
        if (mongodbURI.endsWith("/")) {
            mongodbURI = mongodbURI.slice(0, -1);
        }

        // Final Connection
        await mongoose.connect(`${mongodbURI}/${projectName}`);
        console.log("MongoDB Connection Completed!");

    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
    }
};

export default connectDB;
