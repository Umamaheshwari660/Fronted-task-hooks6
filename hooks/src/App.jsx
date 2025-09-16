import React, { useReducer, useState } from "react";
import TodoItem from "./components/TodoItem";

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [Input, setInput] = useState("");

  const addtodo = () => {
    if (!Input.trim()) return;
    dispatch({ type: "ADD", payload: Input });
    setInput("");
  };

  return (
    <div className="app-container">
      <h1>To-Do-App</h1>
      <div className="input-row">
        <input
          type="text"
          value={Input}
          placeholder="Enter todo..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addtodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={(id) => dispatch({ type: "TOGGLE", payload: id })}
            onDelete={(id) => dispatch({ type: "DELETE", payload: id })}
          />
        ))}
      </ul>
    </div>
  );
}


