import TaskForm from './components/TaskForm';
import TaskList from './components/TaskListNew';
import './styles/modern.css';

function App() {
  return (
    <div className="App">
      <div className="container-card fade-up">
        <header className="header">
          <h1 className="title">📋 TaskBoard</h1>
          <p className="subtitle">Lista de tareas colaborativa</p>
        </header>

        <main className="main-area">
          <section className="card">
            <TaskForm />
          </section>
          <aside className="card">
            <TaskList />
          </aside>
        </main>

        <footer className="footer">
          <p>Examen Parcial - Programación Web | React + Redux</p>
        </footer>
      </div>
    </div>
  );
}


export default App;