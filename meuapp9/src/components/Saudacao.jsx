import { useState, useEffect } from "react"
import "../estilo.css"

export default function Saudacao() {

    const [msg, setMsg] = useState("")

    useEffect(() => {

        const h = new Date().getHours()

        if (h < 12) {
            setMsg("Bom dia")
        }

        else if (h < 18) {
            setMsg("Boa tarde")
        }

        else {
            setMsg("Boa noite")
        }

    }, [])

    return (
        <div className="saudacao-container">

            <div className="card">

                <h1>{msg}</h1>

            </div>

        </div>
    )
}