import { NextRequest,NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import  jwt  from "jsonwebtoken";
import User from "@/models/UserModel";



export async function POST(request:NextRequest){

    try {
        const reqBody = await request.json();
        const {email,password} = reqBody

        const user = await User.findOne({email})
        if(!user){
            return NextResponse.json({message:"User is not found"})
        }
        const comparePassword = bcryptjs.compareSync(password,user.password)
        if(!comparePassword){
            return NextResponse.json({message:"Invalid email password"})
        }
        const tokenData = {
            userId:user._id,
            password:user.password,
            email:user.email,

        }
        const token = await jwt.sign(tokenData,process.env.JWT_SECRET_KEY!,{expiresIn:"1d"})
        const response = NextResponse.json({message:"Login successfully",success:true})
         response.cookies.set("token",token,{
            httpOnly:true
        })

        return response;
    
    } catch (error:any) {
        console.log(error.message)
        return NextResponse.json({error:error.message},{status:500})
    }
}