import mongoose from "mongoose"


export async function connect() {

    try {
        if(!process.env.MONGO_URL){
            throw new Error("MongoDB url is not exist")
        }
         await mongoose.connect(process.env.MONGO_URL)
         const connection = mongoose.connection;
         connection.on("connected",()=>{
            console.log("Database connected successfully",connection)
         })
         connection.on("error",(err)=>{
            console.log("Mongodb connection error.Please make sure MongoDB is running.", + err)
         })
        
    } catch (error:any) {
        console.log("MongoDb connection failed",error.message)
    }

}