import React, { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  
  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="title">Taskify Timer</h1>
          <p className="subtitle">Focus, track time, and finish more tasks.</p>
        </header>

        <section className="main-grid">
          <aside className="panel">
            <TaskForm setTasks={setTasks} />
          </aside>

          <main className="content">
            <TaskList tasks={tasks} setTasks={setTasks} />
          </main>
        </section>
      </div>
    </div>
  );
}

export default App;
