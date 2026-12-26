"use client"
import Link from "next/link";
import axios from "axios";
import React,{useState} from "react";
import toast from "react-hot-toast";

export default function Sinup() {


    const [user,setUser] = useState({username:"",email:"",password:""})
    const [loading,setLoading] = useState(false)

    async function login (){
        try {
            setLoading(true);
            const response = await axios.post("/api/users/signup",user)
            console.log(user)
            console.log(response.data)
            toast.error(response.data.message)
            setLoading(false);
        } catch (error:any) {
            setLoading(false)
            console.log("Failed to send"),
            toast.error(error.message)
        }
    }


    return (
        <div className=" justify-center items-center h-screen flex flex-col gap-4 border border-gray-700 rounded ">
           
            <h1 className="text-2xl font-bold m-4">{loading ? "Loading..." : "SuginUp"}</h1>
            <input type="text" 
            placeholder="Username"
            value={user.username} 
            onChange={(e)=>setUser({...user,username:e.target.value})}
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]
            " />
            <input 
            type="email" 
            placeholder="Email" 
            value={user.email}
            onChange={(e)=>setUser({...user,email:e.target.value})}
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]"
             />
            <input 
            type="password" 
            placeholder="Password"
            value={user.password}
            onChange={(e)=>setUser({...user,password:e.target.value})}
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]"
             />

            <button onClick={login} className="bg-blue-500 text-white rounded px-4 py-2">Signup</button>
            <Link href="/login" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 hover:dark:bg-gray-700 md:dark:hover:text-white">Already have an account? Login</Link>
            
        </div>
    )
}