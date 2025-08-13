import mongoose from 'mongoose';

const connectDB = async ()=>{
    try{
        await mongoose.connect ('mongodb://127.0.0.1:27017/library');
        console.log("mongo db connected sucessfully");
    } catch(err){
        console.error("mongodb connection error",err);
        process.exit(1);
    }
};

export default connectDB;