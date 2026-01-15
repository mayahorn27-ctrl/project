import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";
import TaskCounter from "./components/TaskCounter";

const STORAGE_KEY = "tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text) {
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), text, completed: false }
    ]);
  }

  function toggleTask(id) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  function editTask(id, newText) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, text: newText } : t
    ));
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="app">
      <h1>📝 מנהל משימות</h1>
      <TodoInput onAdd={addTask} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <TodoList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
      <TaskCounter count={activeCount} />
    </div>
  );
}

