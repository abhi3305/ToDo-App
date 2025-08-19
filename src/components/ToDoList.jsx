import React from "react";
import ToDoItem from "./ToDoItem";

// List of all tasks
const ToDoList = ({ todos, onDelete, onToggle, onEdit }) => {
  return (
    <ul>
      {todos.length === 0 && (
        <p className="text-gray-500 text-center">No tasks yet. Add something!</p>
      )}
      {todos.map((todo) => (
        <ToDoItem
          key={todo.id} // Unique key
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default ToDoList;
