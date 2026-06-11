import { useState} from 'react' ;
import './App.css'

function App() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState('');


function alternarTarea(id) {
  setTareas(
    tareas.map((t) =>
      t.id === id ? { ...t, hecha: !t.hecha } : t
   )
 );
}

function elimnarTarea(id) {
  setTareas(tareas.filder((t) => t.id !== id));
}



function agregarTarea() {
  if (texto.trim() === '') return;
  const nueva = {
    id: Date.now(),
    titulo: texto,
    hecha: false,
  };
  setTareas([...tareas, nueva]);
  setTexto('');
}
  return (
    <div className='app'>
      <h1>Mi lista de tareas</h1>
      <div className='entrada'>
        <ul>
          {tareas.map((t) => (
            <li key={t.id}>
              <span
               oneClick={() => alternarTarea(t.id)}
               className={t.hecha ? 'hecha' : ''}
              >
              {t.titulo}
              </span>
              <button onClick={() => elimnarTarea(t.id)}>X</button>
            </li>
          ))}
        </ul>
        <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder='Escribe una tarea'
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>
    </div>
  );
}

export default App;
