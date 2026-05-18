import { useState, useEffect } from 'react'
import '../estilo.css'

export default function Relogio() {

    const [hora, setHora] = useState('')

    useEffect(() => {

        setInterval(() => {
            setHora(new Date().toLocaleTimeString())
        }, 1000)

    }, [])

    return (
        <div className="clock-container">

            <div className="card">

                <h1>Relógio</h1>

                <h2>{hora}</h2>

            </div>

        </div>
    )
}