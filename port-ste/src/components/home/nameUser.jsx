import "./nameUser.css"
import { useState, useEffect } from "react"
import data from "../../data.json"

export function NameUser(){

    const [colorsIndex, setColorIndex] = useState(0)


    const color= ["#5d34af", "#b18aff"]
    const title = data.title[0]

        useEffect(() => {
        const interval = setInterval(() => {
            setColorIndex((prev) => (prev + 1) % color.length)
        }, 2000)
        return () => clearInterval(interval)
    }, [])
    
    return(
        <>
        <div className="name-container">
            <span className="name">Hi, I'm <span style={{ color: color[colorsIndex], transition: "color 1.5s ease-in-out"}}>Stellya</span></span>
            <span className="titleme">{title}</span>
        </div>
        </>
    )
}