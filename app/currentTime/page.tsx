"use client"
import { useEffect, useState } from "react"

export default function CurrentTimePage() {
    const [time, setTime] = useState<string>("");

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const hour = now.getHours().toString().padStart(2,"0");
            const min = now.getMinutes().toString().padStart(2,"0");
            const sec = now.getSeconds().toString().padStart(2, "0");
            setTime(hour + ":" + min + ":" + sec);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <h1 className="text-3xl fond-bold">Current Time</h1>
            <span>{time}</span>
        </>
    )
}