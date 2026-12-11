import mongoose from 'mongoose';
import { env } from './env.js';

export const connectDB = async () => {
    try {
        await mongoose.connect(env.MONGO_URI);
        console.log(`Database connection successful`);
    } catch (error) {
        console.log(`Error in connecting database: ${error}`)
        process.exit(1);
    }
}