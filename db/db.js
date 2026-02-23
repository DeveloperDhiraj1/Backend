const { default:mongoose}=require("mongoose")
const url="mongodb+srv://dhirajsihngh26206_db_user:fJ8bd3b91dnLKccp@cluster0.0nirrxp.mongodb.net/?appName=Cluster0"
const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(url)
        console.log(`MongoDB connected ${conn.connection.host}`)

    }catch(error){
        console.log(`MongoDb Error: ${error}`);
    }
}
module.exports=connectDB