import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../redux/actions";

export default function TaskItem({ task }) {
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  return (
    <div className="task-item">
      <div style={{display:'flex', alignItems:'center', gap:'10px', flex:1}}>
        <input
          type="checkbox"
          checked={task.completada}
          onChange={handleToggle}
          className="checkbox"
        />
        <span className={`task-title ${task.completada ? 'done' : ''}`}>
          {task.titulo}
        </span>
      </div>
      <button onClick={handleDelete} className="btn btn-danger">
        Eliminar
      </button>
    </div>
  );
}
