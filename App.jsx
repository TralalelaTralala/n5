import { useState } from "react";
import TodoList from "./components/TodoList";

function App() {

  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React" },
    { id: 2, title: "Learn Hooks" }
  ]);

  const [text, setText] = useState("");

  const addTask = () => {

    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: text
    };

    setTasks([...tasks, newTask]);

    setText("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Todo List</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>
        Add
      </button>

      <TodoList
        tasks={tasks}
        deleteTask={deleteTask}
      />

    </div>
  );
}

export default App;