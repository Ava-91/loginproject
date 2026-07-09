"use client"

import { mainModule } from "process"
import { useEffect, useState } from "react"

export default function Userpage() {
    const [users, setusers] = useState([])

    useEffect(() => {
        const getusers = async () => {
        const response = await fetch("/api/users")

        const data = await response.json()

        setusers(data.users)
        }
    },[])
    return(
        <main>
            <div>
                <h2>list of registered users</h2>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Password</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map(user => {
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.username}</td>
                                    <td>{user.password}</td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>
            </div>
        </main>
    )
}