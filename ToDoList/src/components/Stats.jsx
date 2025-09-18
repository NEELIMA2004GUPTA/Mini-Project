import React from "react";

function Stats({tasks}){
    const total=tasks.length;
    const completed=tasks.filter(t=>t.completed).length;
    const pending=total-completed;

    return(
    <div className="stats-card">
        <h2>Tasks Statistics</h2>
        <p><span className="label">Total Tasks:</span> {tasks.length}</p>
        <p><span className="label completed">Completed:</span> {tasks.filter(t => t.completed).length}</p>
        <p><span className="label pending">Pending:</span> {tasks.filter(t => !t.completed).length}</p>
    </div>
    );
}

export default Stats;