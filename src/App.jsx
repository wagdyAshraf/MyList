import "./App.css";
import * as React from "react";
import TodoList from "./Component/TodoList";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { todoContext } from "./Context/todoContext";
import { ToastContext } from "./Context/ToastContext";
import SnickBar from "./Component/SnickBar";

let data = [
  {
    id: uuidv4(),
    title: "HTML",
    details: "HyperText Markup Language",
    isCorrect: false,
  },
  {
    id: uuidv4(),
    title: "CSS ",
    details: "Cascading Style Sheets ",
    isCorrect: false,
  },
];

function App() {
  let [todos, setTodos] = useState(data);
  const [open, setOpen] = useState(false);
  const [tost, setTost] = useState({ message: "", severity: "error" });

  function showToast(msg, sev) {
    setOpen(true);
    setTost({ message: msg, severity: sev });

    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <>
      <div
        className="d-flex align-items-center justify-content-center text-center "
        style={{ minHeight: "100vh", background: "#263238" }}
      >
        <todoContext.Provider value={{ todos, setTodos }}>
          <ToastContext.Provider value={{ showToast }}>
            <TodoList />
            <SnickBar open={open} tost={tost} />
          </ToastContext.Provider>
        </todoContext.Provider>
      </div>
    </>
  );
}

export default App;
