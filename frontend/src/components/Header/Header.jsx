import React from "react";
import CreateTask from "../CreateTask/CreateTask";
import "./Header.css";

function Header({ submitForm, titleError, descError }) {
  const [addTask, setAddTask] = React.useState(false);

  return (
    <header>
      <div>
        <h1 className="heading">My Tasks</h1>
        <p>Organize your day, one task at a time.</p>
      </div>

      <button onClick={() => setAddTask((prevState) => !prevState)}>+ New task</button>
      {addTask && <CreateTask submitForm={submitForm} titleError={titleError} descError={descError}/>}
    </header>
  );
}

export default Header;
