import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1/graphql");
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