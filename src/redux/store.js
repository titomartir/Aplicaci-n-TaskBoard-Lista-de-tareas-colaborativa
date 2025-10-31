import { createStore } from 'redux';
import taskReducer from './reducer';

// Crear el store de Redux
const store = createStore(
  taskReducer,
  // Habilitar Redux DevTools Extension (opcional pero útil para debug)
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;