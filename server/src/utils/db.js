import mongoose from "mongoose";

const connectDB=async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connectes successfully`);
    } catch (error) {
        console.log(`Mongodb connection errror:`,error.message());
        process.exit(1);
    }
};

export default connectDB;