import { useState } from "react";
import "./App.css";
import { Button } from "./components/Button";
import { TodoCard } from "./components/TodoCard";
import { getLocalStorage, updateLocalStorage } from "./utils/localStorateUtils";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState(getLocalStorage());
  // console.log(inputValue);
  // console.log(todos);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTodo = {
      id: Date.now(),
      name: inputValue,
      isFinished: false,
    };
    const newLists = [...todos, newTodo];
    setTodos(newLists);
    setInputValue("");
    updateLocalStorage(newLists);
  };

  return (
    <>
      <h1>React Todo</h1>
      <form className="form-container" onSubmit={handleSubmit}>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        ></input>
        <Button>Tambah</Button>
      </form>
      <div className="list-container">
        {todos
          .filter((todo) => !todo.isFinished)
          .map((todo) => (
            <TodoCard todo={todo} setTodos={setTodos} />
          ))}
      </div>
      <h4>List selesai</h4>
      <div className="list-container">
        {todos
          .filter((todo) => todo.isFinished)
          .map((todo) => (
            <TodoCard todo={todo} setTodos={setTodos} />
          ))}
      </div>
    </>
  );
}

export default App;
