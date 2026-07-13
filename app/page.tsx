"use client";

import { useState } from "react";
import Link from "next/link";

export default function Page() {
    const [mode, setMode] = useState("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async () => {
        const endpoint = mode === "login" ? "/api/login" : "/api/register";
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();
        setMessage(data.message);

        if (data.success) {
            setUsername("");
            setPassword("");
        }
    };

    return (
        <main className="min-h-screen bg-[#101412] flex items-center justify-center">
            <div className="w-87.5 bg-[#171c19] border border-[#2b332d] text-[#d4d8d0] rounded-3xl p-6 space-y-4">
                <h2 className="text-3xl font-bold">sign in</h2>

                <div className="flex gap-2">
                    <button
                        onClick={() => setMode("login")}
                        className={`p-2 px-4 rounded-2xl ${mode === "login" ? "bg-[#5c7c5c] text-black" : "bg-[#101412]"}`}
                    >
                        login
                    </button>
                    <button
                        onClick={() => setMode("register")}
                        className={`p-2 px-4 rounded-2xl ${mode === "register" ? "bg-[#5c7c5c] text-black" : "bg-[#101412]"}`}
                    >
                        register
                    </button>
                </div>

                <input
                    placeholder="username"
                    className="w-full bg-[#101412] border border-[#2b332d] p-3 rounded-2xl outline-none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="password"
                    className="w-full bg-[#101412] border border-[#2b332d] p-3 rounded-2xl outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="w-full bg-[#5c7c5c] text-black p-3 rounded-2xl"
                    onClick={handleSubmit}>
                  {mode === "login" ? "Sign In" : "Create Account"}
                </button>

                {message && (
                    <p className={`text-center ${message.includes("success") ? "text-green-400" : "text-red-400"}`}>
                        {message}
                    </p>
                )}

                <Link href="/users" className="block text-center text-sm text-[#5c7c5c] hover:underline">
                    view registered users
                </Link>
            </div>
        </main>
    );
}