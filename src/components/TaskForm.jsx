import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

export default function TaskForm() {
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    const titulo = e.target.titulo.value.trim();
    
    // Validar que no esté vacío
    if (!titulo) {
      alert("Por favor ingresa un título para la tarea");
      return;
    }

    // Crear nueva tarea
    const newTask = {
      id: Date.now(),
      titulo: titulo,
      completada: false
    };

    // Despachar acción
    dispatch(addTask(newTask));
    
    // Limpiar formulario
    e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="form-inline">
      <input
        name="titulo"
        placeholder="Nueva tarea"
        className="input"
      />
      <button type="submit" className="btn btn-primary">
        Agregar
      </button>
    </form>
  );
}
