import mongoose from 'mongoose';

const connectDB = async (retries = 5) => {
    while (retries) {
        try {
            const conn = await mongoose.connect(process.env.MONGO_URI, {
                useNewUrlParser: true,
                useUnifiedTopology: true
            });
            console.log(`MongoDB Connected: ${conn.connection.host}`);
            return;
        } catch (error) {
            console.error(`Error connecting to MongoDB: ${error.message}. Retrying... (${retries} left)`);
            retries -= 1;
            await new Promise(res => setTimeout(res, 5000)); // Wait 5 seconds
        }
    }
    process.exit(1);
};

export default connectDB;
