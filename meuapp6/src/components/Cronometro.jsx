import { useState, useEffect } from "react"
import "../estilo.css"

export default function Cronometro() {

  const [tempo, setTempo] = useState(0)
  const [ativo, setAtivo] = useState(false)

  useEffect(() => {

    let intervalo

    if (ativo) {

      intervalo = setInterval(() => {
        setTempo(t => t + 1)
      }, 1000)

    }

    return () => clearInterval(intervalo)

  }, [ativo])

  return (
    <div className="cronometro-container">

      <div className="card">

        <h1>Cronômetro</h1>

        <h2>{tempo}s</h2>

        <div className="botoes">

          <button onClick={() => setAtivo(true)}>
            Iniciar
          </button>

          <button onClick={() => setAtivo(false)}>
            Pausar
          </button>

          <button
            onClick={() => {
              setTempo(0)
              setAtivo(false)
            }}
          >
            Zerar
          </button>

        </div>

      </div>

    </div>
  )
}