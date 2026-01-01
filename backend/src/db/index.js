import mongoose from "mongoose";
const connectDB = async () =>{
    
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_DB_URI}/${process.env.DB_NAME}`)
        console.log(`/n MongoDB Connected! Host Address: ${connectionInstance.connection.host}`);
    }
    catch(error){
        console.log(process.env.MONGO_DB_URI);
        console.log("MONGODB connection failed error",error);
        process.exit(1)
    }
}

export default connectDB;
