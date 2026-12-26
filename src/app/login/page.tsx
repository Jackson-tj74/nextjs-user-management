"use client"

import Link from "next/link"

export default function Home() {

    return (
        <div className=" justify-center items-center h-screen flex flex-col gap-4">
            <h1 className="text-2xl font-bold m-4">Login</h1>
            <input type="email" 
            placeholder="Email" 
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]
            " />
            <input 
            type="password" 
            placeholder="Password" 
            className="border border-gray-300 rounded px-4 py-2 mb-4 w-[500px]"
             />
            <button className="bg-blue-500 text-white rounded px-4 py-2">Login</button>
            <Link href="/signup" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 hover:dark:bg-gray-700 md:dark:hover:text-white">Don't have an account? Signup</Link>
        </div>
    )
}