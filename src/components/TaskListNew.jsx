import { useSelector } from "react-redux";
import { useState } from "react";
import TaskItem from "./TaskItem";

export default function TaskList() {
  // Estados locales para filtros
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [searchTerm, setSearchTerm] = useState('');
  
  // Obtener tareas del store
  const tasks = useSelector((state) => state.tasks);

  // Filtrar y buscar tareas
  const filteredTasks = tasks.filter(task => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'active' ? !task.completada :
      filter === 'completed' ? task.completada : true;
    
    const matchesSearch = 
      task.titulo.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  // Ordenar tareas - completadas al final
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completada && !b.completada) return 1;
    if (!a.completada && b.completada) return -1;
    return 0;
  });

  // Contador de tareas completadas
  const completedCount = tasks.filter(task => task.completada).length;
  const totalCount = tasks.length;
  const activeCount = totalCount - completedCount;

  return (
    <div>
      {/* Barra de búsqueda y filtros */}
      <div style={{marginBottom: '20px'}}>
        <input
          type="text"
          placeholder="Buscar tareas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input"
          style={{marginBottom: '10px'}}
        />
        <div style={{display: 'flex', gap: '10px'}}>
          <button
            onClick={() => setFilter('all')}
            className={"btn " + (filter === 'all' ? 'btn-primary' : 'btn-ghost')}
          >
            Todas ({totalCount})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={"btn " + (filter === 'active' ? 'btn-primary' : 'btn-ghost')}
          >
            Pendientes ({activeCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={"btn " + (filter === 'completed' ? 'btn-primary' : 'btn-ghost')}
          >
            Completadas ({completedCount})
          </button>
        </div>
      </div>

      {/* Contador global de tareas completadas */}
      <div className="counter">
        <h3>
          Tareas completadas: {completedCount} / {totalCount}
        </h3>
        {completedCount > 0 && (
          <div className="progress-wrap">
            <div
              className="progress-bar"
              style={{ width: `${(completedCount / (totalCount || 1)) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Lista de tareas */}
      {sortedTasks.length === 0 ? (
        <p className="empty">
          {searchTerm 
            ? "No se encontraron tareas que coincidan con tu búsqueda" 
            : filter !== 'all'
              ? `No hay tareas ${filter === 'completed' ? 'completadas' : 'pendientes'}`
              : "No hay tareas. ¡Agrega una nueva tarea arriba!"
          }
        </p>
      ) : (
        <div className="fade-up">
          {sortedTasks.map((task) => (
            <div key={task.id} style={{marginBottom: '10px'}}>
              <TaskItem task={task} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}