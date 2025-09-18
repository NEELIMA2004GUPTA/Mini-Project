import { useEffect, useState } from 'react'
import {Routes,Route} from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import Stats from './components/Stats';

function App(){
  const[tasks,setTasks]=useState(()=>{
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved):[];
  });

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
  },[tasks]);

  const addTask=(task)=>setTasks([...tasks,task])
  const deleteTask=(id)=>setTasks(tasks.filter(t=>t.id != id))
  const toggleComplete=(id)=>
    setTasks(
      tasks.map(t=>
        t.id === id ? {...t,completed:!t.completed}:t
      )
    );

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={
          <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          />
        }></Route>
        <Route path="/add" element={<AddTaskForm addTask={addTask}/>}></Route>
        <Route path="/stats" element={<Stats tasks={tasks}/>}></Route>
      </Routes>
    </div>
  )
}

export default App
