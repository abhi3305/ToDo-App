import React, { useState } from "react";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";

// Main App component
const App = () => {
  const [todos, setTodos] = useState([]); // Store tasks
  const [input, setInput] = useState(""); // Input for new task

  // Add new task
  const handleAdd = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  // Delete a task
  const handleDelete = (id) => setTodos(todos.filter((t) => t.id !== id));

  // Toggle completed status
  const handleToggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  // Edit task text
  const handleEdit = (id, newText) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText } : t)));

  return (
    <div className="min-h-screen bg-red-50 flex flex-col items-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <Header />
        <div className="flex mb-4">
          <input
            type="text"
            placeholder="Add a new task"
            className="flex-1 p-3 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleAdd}
            className="bg-red-600 text-white px-6 rounded-r-xl hover:bg-red-700 transition"
          >
            Add
          </button>
        </div>
        <ToDoList
          todos={todos}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
};

export default App;
