import CreateTask from "../CreateTask/CreateTask";
import "./Header.css";
import React from "react";

function Header({ newTask }) {
  const [addTask, setAddTask] = React.useState(false);
  return (
    <header>
      <div>
        <h1 className="heading">My Tasks</h1>
        <p>Organize your day, one task at a time.</p>
      </div>

      <button onClick={() => setAddTask(true)}>+ New task</button>
      {addTask && <CreateTask newTask={newTask} setAddTask={setAddTask} />}
    </header>
  );
}

export default Header;
