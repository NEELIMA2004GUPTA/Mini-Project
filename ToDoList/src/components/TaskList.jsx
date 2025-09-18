import React from "react";
import TaskItem from "./TaskItem";

function TaskList({tasks,deleteTask,toggleComplete}){
    if(tasks.length===0) return <p>No Task yet!</p>

    return(
       <ul className="task-list">
  {tasks.map((task) => (
    <li key={task.id} className={`task-item ${task.completed ? "completed" : ""}`}>
      <span className="task-title">{task.title}</span>
      <div className="task-actions">
        <button 
          className={task.completed ? "undo-btn" : "complete-btn"} 
          onClick={() => toggleComplete(task.id)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </li>
  ))}
</ul>
);

}

export default TaskList;