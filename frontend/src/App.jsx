import { useState, useEffect } from "react";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Load tasks from MongoDB when the page opens
  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.log("Could not load tasks:", err);
    }
  }

  async function addTask() {
    if (task.trim() === "") return;

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: task }),
    });

    setTask("");
    loadTasks();
  }

  async function toggleTask(item) {
    await fetch(`${API}/${item._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !item.completed }),
    });

    loadTasks();
  }

  async function deleteTask(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTasks();
  }

  return (
    <div className="app">
      <header>
        <h1>TaskMate</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <div className="task-box">
        <h2>My Tasks</h2>

        <div className="input-area">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">
              No tasks yet. Add your first task!
            </p>
          ) : (
            tasks.map((item) => (
              <div className="task-item" key={item._id}>
                <label className={item.completed ? "completed" : ""}>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTask(item)}
                  />
                  {item.title}
                </label>

                <button
                  className="delete"
                  onClick={() => deleteTask(item._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <p className="count">
          Total tasks: {tasks.length}
        </p>

        <p className="count">
          Completed tasks: {tasks.filter(item => item.completed).length}
        </p>
      </div>
    </div>
  );
}

export default App;