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
  var [ editing, setEditing ] = useState<{ value: string; createdAt: number } | null>(null);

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
      <button onClick={saveToDo}>
        {editing !== null ? "Update To Do" : "Add To Do"}
      </button>

      <ToDoList toDos={toDoList} onEdit={updateToDo} onDelete={deleteToDo} />
    </>
  );

  function saveToDo () {
    console.log(editing);
    setToDoList([
      ...toDoList,
      {
        value: inputValue,
        createdAt: editing !== null ? editing.createdAt : Date.now(),
      },
    ]);
    setInputValue("");
    setEditing(null); //when calling set hooks, order does not matter//
  }

  function updateToDo(toDoToUpdate: { value: string; createdAt: number }) {
    deleteToDo(toDoToUpdate);
    setInputValue(toDoToUpdate.value);
    setEditing(toDoToUpdate);
  }

  function deleteToDo(toDoToDelete: { value: string; createdAt: number }) {
    var filteredinputValue = toDoList.filter(function (toDO) {
      return toDO.value !== toDoToDelete.value;
    });

    setToDoList(filteredinputValue);
  }
}
