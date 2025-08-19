import React, { useState } from "react";

// Single task item
const ToDoItem = ({ todo, onDelete, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEditSave = () => {
    onEdit(todo.id, newText); // Save edited text
    setIsEditing(false);
  };

  return (
    <li className="flex items-center justify-between bg-gray-100 p-3 mb-2 rounded-lg shadow-sm">
      {isEditing ? (
        <input
          type="text"
          className="flex-1 border border-gray-300 rounded px-2 py-1 mr-2 focus:outline-none"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span
          className={`flex-1 ${todo.completed ? "line-through text-gray-400" : ""}`}
          onClick={() => onToggle(todo.id)} // Toggle completed
        >
          {todo.text}
        </span>
      )}
      <div className="flex space-x-2">
        {isEditing ? (
          <button
            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            onClick={handleEditSave}
          >
            Save
          </button>
        ) : (
          <button
            className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
            onClick={() => setIsEditing(true)} // Start editing
          >
            Edit
          </button>
        )}
        <button
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          onClick={() => onDelete(todo.id)} // Delete task
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default ToDoItem;
