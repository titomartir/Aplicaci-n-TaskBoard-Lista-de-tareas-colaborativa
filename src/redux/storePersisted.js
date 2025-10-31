import { createStore } from 'redux';
import taskReducer from './reducer';

// Persistencia simple en localStorage
const PERSIST_KEY = 'taskboard_state';

function loadState() {
  try {
    const s = localStorage.getItem(PERSIST_KEY);
    if (!s) return undefined;
    return JSON.parse(s);
  } catch (err) {
    console.warn('No se pudo cargar el estado persistido', err);
    return undefined;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(PERSIST_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('No se pudo guardar el estado', err);
  }
}

const persistedState = loadState();

// Crear el store con el estado persistido (si existe)
const store = createStore(
  taskReducer,
  persistedState,
  // Habilitar Redux DevTools Extension (opcional pero útil para debug)
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// Guardar tareas en localStorage en cada cambio
store.subscribe(() => {
  saveState({ tasks: store.getState().tasks });
});

export default store;
