import mongoose from "mongoose";

const connectDB = async () =>{
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`db connected to ${conn.connection.host}`);
    }
    catch(error){
        console.log(`error when connection to db ${error}`);
        process.exit(1);
    }
}

export default connectDB