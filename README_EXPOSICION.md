# TaskBoard - Aplicación de Gestión de Tareas
## Estructura y Funcionamiento

### 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React reutilizables
│ ├── TaskList.jsx      # Lista de tareas con filtros y ordenamiento
│ ├── TaskForm.jsx      # Formulario para crear nuevas tareas
│ └── TaskItem.jsx      # Componente individual de tarea
├── redux/              # Gestión de estado global
│ ├── actions.js        # Acciones: ADD_TASK, TOGGLE_TASK, DELETE_TASK
│ ├── reducer.js        # Lógica de actualización del estado
│ └── store.js         # Configuración de Redux store
└── App.jsx            # Componente principal
```

### 🔄 Flujo de Datos

1. **Creación de Tareas (`TaskForm.jsx`)**
   ```jsx
   // Cuando el usuario envía el formulario:
   const newTask = {
     id: Date.now(),
     titulo: titulo,
     completada: false
   };
   dispatch(addTask(newTask));
   ```

2. **Gestión de Estado (Redux)**
   ```jsx
   // actions.js - Define las acciones posibles
   export const addTask = (task) => ({
     type: ADD_TASK,
     payload: task
   });

   // reducer.js - Maneja las actualizaciones del estado
   case ADD_TASK:
     return {
       ...state,
       tasks: [...state.tasks, action.payload]
     };
   ```

3. **Visualización (`TaskList.jsx`)**
   ```jsx
   // Obtener tareas del store
   const tasks = useSelector((state) => state.tasks);
   
   // Ordenamiento de tareas completadas al final
   const sortedTasks = [...tasks].sort((a, b) => {
     if (a.completada && !b.completada) return 1;
     if (!a.completada && b.completada) return -1;
     return 0;
   });
   ```

### 🎯 Funcionalidades Principales

#### 1. Ordenamiento Inteligente
- Las tareas completadas se mueven automáticamente al final de la lista
- Implementado mediante función de ordenamiento en `TaskList.jsx`
- Mantiene las tareas activas más visibles

```jsx
// Código de ordenamiento en TaskList.jsx
const sortedTasks = [...tasks].sort((a, b) => {
  if (a.completada && !b.completada) return 1;  // Mueve completadas al final
  if (!a.completada && b.completada) return -1; // Mantiene activas al inicio
  return 0;
});
```

#### 2. Contador Global de Tareas
- Muestra progreso total de tareas completadas
- Incluye barra de progreso visual
- Actualización en tiempo real

```jsx
// Implementación del contador en TaskList.jsx
const completedCount = tasks.filter(task => task.completada).length;
const totalCount = tasks.length;

// Visualización
<div className="counter">
  <h3>Tareas completadas: {completedCount} / {totalCount}</h3>
  <div className="progress-wrap">
    <div
      className="progress-bar"
      style={{ width: `${(completedCount/totalCount)*100}%` }}
    />
  </div>
</div>
```

### 🚀 Mejoras Adicionales Implementadas

1. **Filtros de Tareas**
   - Todas
   - Pendientes
   - Completadas

2. **Búsqueda en Tiempo Real**
   ```jsx
   const [searchTerm, setSearchTerm] = useState('');
   // Filtrado de tareas
   const matchesSearch = task.titulo.toLowerCase()
     .includes(searchTerm.toLowerCase());
   ```

3. **Persistencia de Datos**
   - Almacenamiento automático en localStorage
   - Recuperación al recargar la página

4. **UI/UX Moderno**
   - Tema oscuro con acentos en púrpura
   - Animaciones y transiciones suaves
   - Layout responsivo
   - Feedback visual en interacciones

### 💡 Conceptos Clave Aplicados

1. **Redux para Estado Global**
   - Store centralizado
   - Acciones y reducers
   - Flujo unidireccional de datos

2. **Componentes React**
   - Componentes funcionales
   - Hooks (useState, useSelector)
   - Props y estado local

3. **JavaScript Moderno**
   - Array methods (filter, map, sort)
   - Destructuring
   - Template literals
   - Arrow functions

4. **CSS Avanzado**
   - Variables CSS
   - Flexbox y Grid
   - Transiciones y animaciones
   - Media queries para responsividad

### 📱 Demostración de Funcionalidades

1. **Crear Tarea**
   - Ingresar título
   - Validación de entrada
   - Animación de nueva tarea

2. **Gestionar Tareas**
   - Marcar como completada
   - Eliminar tarea
   - Ver tarea moverse al final cuando se completa

3. **Filtrar y Buscar**
   - Usar barra de búsqueda
   - Aplicar filtros
   - Observar contador actualizado

### 🔍 Prueba del Sistema
1. Ejecutar la aplicación:
   ```bash
   npm install
   npm run dev
   ```
2. Abrir http://localhost:5173
3. Crear varias tareas
4. Probar ordenamiento y filtros
5. Verificar persistencia (recargar página)

Este proyecto demuestra la implementación de un sistema de gestión de tareas completo, utilizando React y Redux, con énfasis en la experiencia del usuario y la mantenibilidad del código.