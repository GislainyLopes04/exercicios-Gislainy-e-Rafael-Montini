import { useState } from 'react'
import '../estilo.css'

export default function Tema() {

    const [darkMode, setDarkMode] = useState(false)

    const trocarTema = () => {
        setDarkMode(!darkMode)
    }

    return (
        <div className={darkMode ? 'dark-container' : 'light-container'}>

            <div className="card">

                <h1>
                    {darkMode ? 'Modo Escuro' : 'Modo Claro'}
                </h1>

                <button onClick={trocarTema}>
                    Trocar Tema
                </button>

            </div>

        </div>
    )
}