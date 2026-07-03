"use client"

import { useState } from "react"
import Link from "next/link"
export default function Page(){

  const [mode,setmode]=useState("login")

  return(
    <main className="min-h-screen bg-[#101412] flex items-center justify-center">

      <div className="w-87.5 bg-[#171c19] border border-[#2b332d] text-[#d4d8d0] rounded-3xl p-6 space-y-4">

        <h2 className="text-3xl text-bold">
          sign in
        </h2>

        <div className="flex gap-2">

          <button
            onClick={()=>setmode("login")}
            className={`p-2 px-4 rounded-2xl ${mode=="login"?"bg-[#5c7c5c] text-black":"bg-[#101412]"}`}
          >
            login
          </button>

          <button
            onClick={()=>setmode("register")}
            className={`p-2 px-4 rounded-2xl ${mode=="register"?"bg-[#5c7c5c] text-black":"bg-[#101412]"}`}
          >
            register
          </button>

        </div>

        <input
          placeholder="username"
          className="w-full bg-[#101412] border border-[#2b332d] p-3 rounded-2xl outline-none"
        />

        <input
          type="password"
          placeholder="password"
          className="w-full bg-[#101412] border border-[#2b332d] p-3 rounded-2xl outline-none"
        />

        <button className="w-full bg-[#5c7c5c] text-black p-3 rounded-2xl">
          continue
        </button>
        <Link href="" className="text-amber-300 text-5xl">view registered users</Link>
      </div>

    </main>
  )
}