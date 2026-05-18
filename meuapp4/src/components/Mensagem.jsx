import { useState } from 'react'
import '../estilo.css'

export default function Mensagem() {

    const [mostrar, setMostrar] = useState(false)

    return (
        <div className="message-container">

            <div className="card">

                <h1>Mensagem</h1>

                <button onClick={() => setMostrar(!mostrar)}>
                    Mostrar Mensagem
                </button>

                {mostrar ? <p>Olá</p> : null}

            </div>

        </div>
    )
}