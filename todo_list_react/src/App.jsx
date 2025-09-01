import { useState } from "react";
import TodoItem from "./TodoItem";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  // ➕ Solo agrega
  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        { id: Date.now(), texto: input.trim(), completada: false },
      ]);
      setInput('');
    }
  };

  // ✅ Solo edita
  const guardarEdicion = () => {
    if (input.trim() && editandoId !== null) {
      setTareas(
        tareas.map((tarea) =>
          tarea.id === editandoId ? { ...tarea, texto: input.trim() } : tarea
        )
      );
      setInput('');
      setEditandoId(null);
    }
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completada: !tarea.completada }
          : tarea
      )
    );
  };

  const deleteTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const iniciarEdicion = (id) => {
    const tarea = tareas.find((t) => t.id === id);
    if (tarea) {
      setInput(tarea.texto);
      setEditandoId(id);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5 text-center">
        Mi lista de tareas React
      </h1>
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 p-2 border rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe aquí tu tarea"
        />
        {editandoId ? (
          <button
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={guardarEdicion}
          >
            Guardar
          </button>
        ) : (
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={agregarTarea}
          >
            Añadir
          </button>
        )}
      </div>

      <div className="space-y-2 mt-4">
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleCompletada={toggleCompletada}
            deleteTarea={deleteTarea}
            iniciarEdicion={iniciarEdicion}
          />
        ))}
      </div>
    </div>
  );
}
