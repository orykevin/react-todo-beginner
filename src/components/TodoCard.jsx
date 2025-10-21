import { useState } from "react";
import { Button } from "./Button";
import { updateLocalStorage } from "../utils/localStorateUtils";

export const TodoCard = (props) => {
  const [isEdit, setIsEdit] = useState(false);
  const [inputValue, setInputValue] = useState(props.todo.name);

  const handleSimpan = () => {
    props.setTodos((prevTodos) => {
      const newLists = prevTodos.map((todo) =>
        todo.id === props.todo.id ? { ...todo, name: inputValue } : todo
      );
      updateLocalStorage(newLists);
      return newLists;
    });
    setIsEdit(false);
  };
  const handleHapus = () => {
    props.setTodos((prevTodos) => {
      const newLists = prevTodos.filter((todo) => props.todo.id !== todo.id);
      updateLocalStorage(newLists);
      return newLists;
    });
  };
  const handleSelesai = () => {
    props.setTodos((prevTodos) => {
      const newLists = prevTodos.map((todo) =>
        todo.id === props.todo.id ? { ...todo, isFinished: true } : todo
      );
      updateLocalStorage(newLists);
      return newLists;
    });
  };

  return (
    <div className="todo-card-container">
      {isEdit ? (
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      ) : (
        <p
          style={
            props.todo.isFinished ? { textDecoration: "line-through" } : {}
          }
        >
          {props.todo.name}
        </p>
      )}
      <div className="todo-action">
        {[
          isEdit ? (
            <Button onClickEvent={handleSimpan}>Simpan</Button>
          ) : (
            <Button onClickEvent={() => setIsEdit(true)}>Ubah</Button>
          ),
        ]}
        <Button onClickEvent={handleHapus}>Hapus</Button>
        {!props.todo.isFinished && (
          <Button onClickEvent={handleSelesai}>Selesai</Button>
        )}
      </div>
    </div>
  );
};
