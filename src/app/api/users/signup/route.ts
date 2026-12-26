import { connect } from "@/dbConfig/dbConfig";
import {  NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import User from "@/models/UserModel";


connect()

export  async function POST(request:NextRequest) {


    try {
        const reqBody = await request.json();
        const {username,email,password} = reqBody;
        
        const user = await User.findOne({email})
        if(user){
            return NextResponse.json({message:"User is already exists"})
        }
        const hashPassword = bcryptjs.hashSync(password,10)

        const newUser = new User({
            username,
            email,
            password:hashPassword
        })
        const savedUser = await newUser.save();

        return NextResponse.json({message:"User created successfully",success:true,savedUser},{status:201})
        
    } catch (error:any) {
        console.log(error)
        return NextResponse.json({error:error.message,sucess:false},{status:500})
    }

}