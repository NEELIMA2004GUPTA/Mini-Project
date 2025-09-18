import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav>
    <div className="nav-left">To Do List</div>
      <div className="nav-center">
        <Link to="/">Tasks</Link>
        <Link to="/add">Add Task</Link>
        <Link to="/stats">Stats</Link>
      </div>
      <div className="nav-right">“Stay productive, one task at a time.”</div>
    </nav>
  );
}

export default Header;

