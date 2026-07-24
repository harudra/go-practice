import { useEffect, useState } from "react";

const API_URL = "http://localhost:8080/api/todos";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Todoの取得に失敗しました");
      }

      const data = await response.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedTask = task.trim();

    if (!trimmedTask) {
      setError("Todoを入力してください");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          task: trimmedTask,
        }),
      });

      const createdTodo = await response.json();

      if (!response.ok) {
        throw new Error(createdTodo.error ?? "Todoの作成に失敗しました");
      }

      setTodos((currentTodos) => [...currentTodos, createdTodo]);
      setTask("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <h1>Todo一覧</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          placeholder="新しいTodo"
          onChange={(event) => setTask(event.target.value)}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "追加中..." : "追加"}
        </button>
      </form>

      {error && <p>{error}</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.task}</li>
        ))}
      </ul>
    </main>
  );
}

export default TodoList;
