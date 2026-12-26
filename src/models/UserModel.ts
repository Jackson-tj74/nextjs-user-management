import mongoose from "mongoose";

const UsersShema = new mongoose.Schema({

    username:{
        type:String,
        required:[true,"Please provide a username"]
    },
    email:{
        type:String,
        required:[true,"Please provide an email"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"Please provide a password"]
    },
    isVarified:{
        type:Boolean,
        default:false
    },
    forgotPasswordToken:String,
    forgotPasswordTokenExpiry:Date,
    verificationToken:String,
    verificationTokenExpiry:Date,

},{timestamps:true})
const User = mongoose.models.users || mongoose.model("users",UsersShema)
export default User