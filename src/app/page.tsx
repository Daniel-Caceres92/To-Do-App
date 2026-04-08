"use client";
import { Span } from "next/dist/trace";
import classes from "./page.module.css";
import ToDoList from "./ToDoList";
import React, { useState } from "react";

export default function Home() {
  var [toDoList, setToDoList] = useState<
    Array<{
      value: string;
      createdAt: number;
    }>
  >([
    {
      value: " ",
      createdAt: Date.now(),
    },
  ]);
  var [inputValue, setInputValue] = useState<string>("");
  var [isEditing, setIsEditing] = useState<boolean>(false);

  return (
    <>
      <div className={classes.toDoInput}>
        <label htmlFor="ToDoTextInput">Two do text</label>
        <input
          type="text"
          placeholder="Type Garbage"
          id="ToDoTextInput"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      <button onClick={addToDo}>
        {isEditing ? "Update To Do" : "Add To Do"}
      </button>

      <ToDoList toDos={toDoList} onEdit={updateToDo} onDelete={deleteToDo} />
    </>
  );
  function addToDo() {
    setToDoList([
      ...toDoList,
      {
        value: inputValue,
        createdAt: Date.now(),
      },
    ]);
    setInputValue("");
    setIsEditing(false); //when calling set hooks, order does not matter//
  }
  function updateToDo(toDoToUpdate: { value: string; createdAt: number }) {
    deleteToDo(toDoToUpdate);
    setInputValue(toDoToUpdate);
    setIsEditing(true);
  }

  function deleteToDo(toDoToDelete: { value: string; createdAt: number }) {
    var filteredinputValue = toDoList.filter(function (toDO) {
      return toDO.value !== toDoToDelete.value;
    });

    setToDoList(filteredinputValue);
  }
}
