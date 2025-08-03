import logo from "./logo.svg";
import "./App.css";
import Todolist from "./Todolist";
import { Contextodos } from "./Contextodos";
import { v4 as uuidv4 } from "uuid";
import MySnackBar from "./MySnackBar";
import { useState } from "react";
import {  ToastProvider } from "./ToastContext";

const initaltodo = [
  {
    id: uuidv4(),
    title: "كتاب",
    details: "التفاصيل",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "كتاب",
    details: "التفاصيل",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initaltodo);
  

 
  return (
    <ToastProvider>
    <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "black",
        height: "100vh",
        direction: "ltr",
      }}
    >
      <Contextodos.Provider value={{ todos: todos, setTodos: setTodos }}>
       
        <Todolist />
      </Contextodos.Provider>
    </div>
    </ToastProvider> 
  );
}

export default App;
