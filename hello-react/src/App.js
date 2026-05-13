import { useState } from "react"

function App() {
  const [tarea, setTarea] = useState("")
  const [lista, setLista] = useState([])

  const agregarTarea = () => {
    if (tarea.trim() === "") return

    setLista([...lista, tarea])
    setTarea("")
  }

  const eliminarTarea = (index) => {
    const nuevaLista = lista.filter((_, i) => i !== index)
    setLista(nuevaLista)
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>Lista de Tareas 📝</h1>

      <input
        type="text"
        placeholder="Escribe una tarea"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {lista.map((item, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            {item}

            <button
              onClick={() => eliminarTarea(index)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App; 