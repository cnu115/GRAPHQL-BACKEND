import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const db_url = process.env.MONGO_DB_URL || "mongodb://127.0.0.1/graphql";
        await mongoose.connect(db_url);
        console.log('db connected!')
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error('db error occurred:', error.message);
        } else {
            console.error('An unknown error occurred:', error);
        }
    }
};

export default connectDB;