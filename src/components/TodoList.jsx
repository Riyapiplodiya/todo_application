import React, { useState, useEffect } from "react";
import '../styles/Todo_List.css'
import Search from './Search';
import Accordion from './Accordion';
import { useLocation } from "react-router-dom";



export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const location = useLocation();

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, [location.pathname]);

  //Delete
  const deleteTask = (index) => {
    const updated = [...tasks];
    updated.splice(index, 1);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  //search
  const searchedTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    task.description.toLowerCase().includes(search.toLowerCase())
  );



  return (
    <div className="div">
      <Search search={search} setSearch={setSearch} />
      
      <Accordion
        title="In Progress"
        tasks={searchedTasks
          .map((task, index) => ({ task, index }))
          .filter(item => item.task.status === "In Progress")}
        onDelete={deleteTask}
      />

      <Accordion
        title="Pending"
        tasks={searchedTasks
          .map((task, index) => ({ task, index }))
          .filter(item => item.task.status === "Pending")}
        onDelete={deleteTask}
      />

      <Accordion
        title="Complete"
        tasks={searchedTasks
          .map((task, index) => ({ task, index }))
          .filter(item => item.task.status === "Complete")}
        onDelete={deleteTask}
      />
    </div>


  );

}