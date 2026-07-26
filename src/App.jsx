import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <main className="app">
      <header className="hero">
        <div className="brand">
          <div className="logo">✓</div>

          <div>
            <h2>TaskFlow</h2>
            <p>Powered by Redux Toolkit</p>
          </div>
        </div>

        <span className="eyebrow">PRODUCTIVITY DASHBOARD</span>

        <h1>Make progress, one task at a time.</h1>

        <p className="hero-text">
          Organize your priorities, track your progress, and stay focused.
        </p>
      </header>

      <Dashboard />

      <TaskForm />

      <TaskList />
    </main>
  );
}

export default App;