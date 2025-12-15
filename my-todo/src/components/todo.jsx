import React, { useState, useEffect } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    const newTodo = { id: Date.now().toString() + Math.random().toString(36).slice(2), text };
    setTodos((s) => [...s, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => setTodos((s) => s.filter((t) => t.id !== id));

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const saveEdit = (id) => {
    const text = editingText.trim();
    if (!text) return;
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, text } : t)));
    setEditingId(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const handleKeyAdd = (e) => {
    if (e.key === "Enter") addTodo();
  };

  const handleKeyEdit = (e, id) => {
    if (e.key === "Enter") saveEdit(id);
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyAdd} placeholder="Enter a todo item" />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul style={{ paddingLeft: 0, listStyle: "none" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            {editingId === todo.id ? (
              <>
                <input type="text" value={editingText} onChange={(e) => setEditingText(e.target.value)} onKeyDown={(e) => handleKeyEdit(e, todo.id)} />
                <button onClick={() => saveEdit(todo.id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{ flex: 1 }}>{todo.text}</span>
                <button onClick={() => startEdit(todo)}>Edit</button>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
