import { useState } from "react"
import "../estilo.css"

export default function CorAleatoria() {

    const cores = [
        "red",
        "blue",
        "green",
        "purple",
        "orange",
        "yellow"
    ]

    const [cor, setCor] = useState("white")

    function mudar() {

        setCor(
            cores[
                Math.floor(Math.random() * cores.length)
            ]
        )
    }

    return (
        <div
            className="cor-container"
            style={{ backgroundColor: cor }}
        >

            <div className="card">

                <h1>Cor Atual</h1>

                <h2>{cor}</h2>

                <button onClick={mudar}>
                    Mudar Cor
                </button>

            </div>

        </div>
    )
}