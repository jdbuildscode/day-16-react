import { useState } from 'react'
import './App.css'

function App() {
  // STATE 1 - Counter
  const [count, setCount] = useState(0)

  // STATE 2 - Name input
  const [name, setName] = useState("")

  // STATE 3 - Dark/Light mode
  const [darkMode, setDarkMode] = useState(true)

  // STATE 4 - Tasks list
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState("")

  function addTask() {
    if (taskInput.trim() === "") return
    setTasks([...tasks, taskInput])
    setTaskInput("")
  }

  function removeTask(index) {
    let newTasks = tasks.filter(function(task, i) {
      return i !== index
    })
    setTasks(newTasks)
  }

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      <nav className="navbar">
        <h2 className="logo">useState Examples</h2>
        <button 
          className="mode-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </nav>

      <div className="container">

        {/* COUNTER */}
        <div className="card">
          <h2>Counter</h2>
          <p className="big-number">{count}</p>
          <div className="btn-group">
            <button onClick={() => setCount(count - 1)}>-</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>

        {/* NAME INPUT */}
        <div className="card">
          <h2>Live Input</h2>
          <input
            type="text"
            placeholder="Type your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {name && <p className="greeting">Hello, {name}! 👋</p>}
        </div>

        {/* TASK LIST */}
        <div className="card">
          <h2>Task List</h2>
          <div className="input-row">
            <input
              type="text"
              placeholder="Add a task..."
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
            />
            <button onClick={addTask}>Add</button>
          </div>
          <ul className="task-list">
            {tasks.map(function(task, index) {
              return (
                <li key={index} className="task-item">
                  <span>{task}</span>
                  <button 
                    className="delete-btn"
                    onClick={() => removeTask(index)}
                  >✕</button>
                </li>
              )
            })}
          </ul>
          {tasks.length === 0 && <p className="empty">No tasks yet. Add one above.</p>}
        </div>

      </div>
    </div>
  )
}

export default App