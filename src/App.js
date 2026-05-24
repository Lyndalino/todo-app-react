import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/tasks")
      .then(response => response.json())
      .then(data => setTasks(data));
  }, []);

  return (
    <div className="app">
      <h1>📝 Todo App</h1>
      <div className="tasks-list">
        {tasks.map(task => (
          <div key={task.id} className="task-card">
            <h3>{task.titre}</h3>
            <p>{task.description}</p>
            <span className={`statut ${task.statut}`}>{task.statut}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;