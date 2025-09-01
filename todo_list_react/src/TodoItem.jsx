import {TrashIcon, PencilIcon} from '@heroicons/react/24/solid';

export default function TodoItem({tarea, toggleCompletada, deleteTarea, iniciarEdicion}) {
  return (
    <div className="flex item-center p-3 bg-white shadow-sm rounded">
     <span className={tarea.completada ? 'line-through text-gray-400 ' : 'text-gray-800'}>{tarea.texto}</span>
     <div className="flex justify-around items-center gap-3">
     <input className="w-4 h-4" type="checkbox" checked={tarea.completada} onChange={() => toggleCompletada(tarea.id)}/>
     <button onClick={() => deleteTarea(tarea.id)} >
      <TrashIcon className="w-5 h-5 text-gray-800 hover:text-red-800"/>
      </button>
      <button onClick={() => iniciarEdicion(tarea.id)} title="Editar">
        <PencilIcon className="w-5 h-5 text-gray-800 hover:text-blue-800"/>
      </button>
      </div>
    </div>
  
  )
}