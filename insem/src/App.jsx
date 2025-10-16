import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");  // Input box value
  const [tasks, setTasks] = useState([]); // List of all tasks

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask(""); // Clear input box
    }
  };

  return (
    <div className="app">
      <h2> To-Do List</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;