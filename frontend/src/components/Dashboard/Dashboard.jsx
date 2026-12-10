import Header from "../Header/Header";
import "./Dashboard.css";
import TaskSummary from "../TaskSummary/TaskSummary";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";
import React from "react";

function Dashboard({ tasks, toggleTask, deleteTask, newTask, editTask }) {
  const [keyWord, setKeyWord] = React.useState("");
  function searchTask(event) {
    setKeyWord(event.currentTarget.value);
  }

  const filterList = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(keyWord.toLocaleLowerCase()) ||
      task.description.toLowerCase().includes(keyWord.toLocaleLowerCase()),
  );

  function handleClear() {
    setKeyWord("");
  }
  return (
    <div className="dashboard">
      <Header newTask={newTask} />
      <TaskSummary tasks={tasks} />
      <TaskFilter
        tasks={tasks}
        searchTask={searchTask}
        handleClear={handleClear}
        keyWord={keyWord}
      />
      <TaskList
        tasks={tasks}
        filter={filterList}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default Dashboard;
