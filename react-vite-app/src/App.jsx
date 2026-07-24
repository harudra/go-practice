import { Link, Route, Routes } from "react-router-dom";

import Login from "./Login.jsx";
import TodoList from "./TodoList.jsx";
import "./App.css";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Todo一覧</Link>
        {" | "}
        <Link to="/login">ログイン</Link>
      </nav>

      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<h1>ページが見つかりません</h1>} />
      </Routes>
    </>
  );
}

export default App;
