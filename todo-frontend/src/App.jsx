import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const addTodo = () => {
    if (!title.trim()) return;

    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-indigo-950 to-purple-950 flex items-center justify-center p-10">

      {/* Glass Card */}
      <div className="w-[420px] backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(139,92,246,0.3)] p-8 text-white">

        <h1 className="text-3xl font-bold text-center mb-6 tracking-widest text-purple-300">
         Todo List
        </h1>

        {/* Input */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter a mission..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 bg-black/40 border border-purple-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-purple-300"
          />

          <button
            onClick={addTodo}
            className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-lg font-medium shadow-lg shadow-purple-500/40 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-black/40 border border-purple-800 px-4 py-3 rounded-lg hover:bg-purple-900/40 transition"
            >
              <span className="text-purple-100">{todo.title}</span>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-400 hover:text-red-300 transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default App;