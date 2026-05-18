import { useState } from "react"

export default function RandomNumberGenerator() {

    const [numero, setNumero] = useState(0)

    const gerarNumero = () => {

        const x =
            Math.floor(Math.random() * 100) + 1

        setNumero(x)
    }

    return (
        <div className="card">

            <h1>Número Aleatório</h1>

            <h2>{numero}</h2>

            <button onClick={gerarNumero}>
                Gerar Número
            </button>

        </div>
    )
}