"use client"

import Link from "next/link"
import axios from "axios"
import React,{ useState } from "react"
import {toast} from "sonner"
import { useRouter } from "next/navigation"

export default function Home() {

    const router = useRouter();

    const [user,setUser] = useState({email:"",password:""})
    const [isLoading,setIsLoading] = useState(false)
    

    async function login(){
         
        try {
            setIsLoading(true)
            const response = await axios.post("/api/users/login",user)
            router.push("/profile")
             console.log(response.data || "login sucess")
             toast.success(response.data.message || "Login sucesssully" )
            

        } catch (error:any) {
            const errorMessage = error.response?.data?.message || error.message || "Login failed"
            console.log("Login failed",error.message)
            toast.error(errorMessage)

        }finally{
            setIsLoading(false)
        }

    }

    return (
        <div className=" justify-center items-center h-screen flex flex-col gap-4">
            <h1 className="text-2xl font-bold m-4">{isLoading ? "Loading...." : "Login" }</h1>
            <input type="email" 
            placeholder="Email"
            value={user.email}
            onChange={(e)=>setUser({...user,email:e.target.value})}
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]
            " />
            <input 
            type="password" 
            placeholder="Password" 
            value={user.password}
            onChange={(e)=>setUser({...user,password:e.target.value})}
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]"
             />
            <button onClick={login} className="bg-blue-500 text-white rounded px-4 py-2">Login</button>
            <Link href="/signup" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 hover:dark:bg-gray-700 md:dark:hover:text-white">Don't have an account? Signup</Link>
        </div>
    )
}