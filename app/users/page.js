"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const getUsers = async () => {
            const response = await fetch("/api/users");
            const data = await response.json();
            setUsers(data.users);
        };

        getUsers();
    }, []);

    return (
        <main className="min-h-screen bg-[#101412] flex items-center justify-center p-6">

            <div className="w-full max-w-4xl bg-[#171c19] border border-[#2b332d] rounded-3xl p-6 text-[#d4d8d0]">

                <div className="flex items-center justify-between mb-6">

                    <div>
                        <h1 className="text-3xl font-bold">
                            Registered Users
                        </h1>

                        <p className="text-sm text-gray-400 mt-1">
                            Total users: {users.length}
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="bg-[#5c7c5c] text-black px-4 py-2 rounded-2xl transition hover:brightness-110"
                    >
                        Back
                    </Link>

                </div>

                <div className="overflow-hidden rounded-2xl border border-[#2b332d]">

                    <table className="w-full">

                        <thead className="bg-[#101412]">

                            <tr>

                                <th className="text-left p-4 font-semibold">
                                    ID
                                </th>

                                <th className="text-left p-4 font-semibold">
                                    Username
                                </th>

                                <th className="text-left p-4 font-semibold">
                                    Password
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {users.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={3}
                                        className="text-center py-10 text-gray-500"
                                    >
                                        No registered users.
                                    </td>

                                </tr>

                            ) : (

                                users.map((user) => (

                                    <tr
                                        key={user.id}
                                        className="border-t border-[#2b332d] hover:bg-[#202723] transition-colors"
                                    >

                                        <td className="p-4">
                                            {user.id}
                                        </td>

                                        <td className="p-4 font-medium">
                                            {user.username}
                                        </td>

                                        <td className="p-4 text-gray-400 font-mono">
                                            {user.password}
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </main>
    );
}