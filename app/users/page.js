"use client"

import { useEffect, useState } from "react"

export default function Userpage() {
    const [users, setusers] = useState([])

    useEffect(() => {
    const getusers = async () => {
    const response = await fetch("/api/users")

    const data = await response.json()

    setusers(data.users)
    }
    })

}