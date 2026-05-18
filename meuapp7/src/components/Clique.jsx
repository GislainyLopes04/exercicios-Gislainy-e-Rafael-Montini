import { useState } from "react"
import "../estilo.css"

export default function Cliques() {

    const [cliques, setCliques] = useState(0)

    return (
        <div className="cliques-container">

            <div className="card">

                <h1>Contador de Cliques</h1>

                <h2>{cliques}</h2>

                <button
                    onClick={() => setCliques(cliques + 1)}
                >
                    Clique Aqui
                </button>

            </div>

        </div>
    )
}