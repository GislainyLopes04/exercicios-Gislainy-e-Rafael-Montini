import { useState } from 'react'

export default function Tema() {

    const [escuro, setEscuro] = useState(false)

    return (
        <div className={escuro ? 'card dark' : 'card'}>

            <h1>
                {escuro
                    ? 'Modo Escuro'
                    : 'Modo Claro'}
            </h1>

            <button
                onClick={() => setEscuro(!escuro)}
            >
                Trocar Tema
            </button>

        </div>
    )
}