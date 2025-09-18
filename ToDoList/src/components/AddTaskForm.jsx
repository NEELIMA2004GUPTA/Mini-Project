import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

function AddTaskForm({addTask}){
    const[title,setTitle]=useState("");
    const navigate=useNavigate();

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!title) return;
        addTask({id:uuidv4(),title,completed:false})
        setTitle("")
        navigate("/")
    };

    return(
    <form onSubmit={handleSubmit} className="task-form">
    <input
    type="text"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="Enter task..."
    className="task-input"
  />
  <button type="submit" className="add-btn">Add Task</button>
</form>);
}

export default AddTaskForm;