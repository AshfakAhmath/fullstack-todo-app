import Header from "../Header/Header";
import "./Dashboard.css";
import TaskSummary from "../TaskSummary/TaskSummary";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";
import React from "react";

function Dashboard({ tasks, toggleTask, deleteTask, newTask, editTask }) {
  const [keyword, setKeyWord] = React.useState("");
  const [selectedStatus, setSelectedStatus] = React.useState("all");
  function searchTask(event) {
    setKeyWord(event.currentTarget.value);
  }
  const lowerKeyword = keyword.toLocaleLowerCase();
  const filterList = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(lowerKeyword) ||
      task.description.toLowerCase().includes(lowerKeyword),
  );
  let finalFilter = filterList;
  if (selectedStatus === "all") {
    finalFilter = filterList;
  } else if (selectedStatus === "pending") {
    finalFilter = filterList.filter((task) => task.isComplete === false);
  } else if (selectedStatus === "completed") {
    finalFilter = filterList.filter((task) => task.isComplete === true);
  }
  function handleClear() {
    setKeyWord("");
  }
  function handlePending() {
    setSelectedStatus("pending");
  }
  function handleCompleted() {
    setSelectedStatus("completed");
  }
  function handleAll() {
    setSelectedStatus("all");
  }
  return (
    <div className="dashboard">
      <Header newTask={newTask} />
      <TaskSummary tasks={tasks} />
      <TaskFilter
        searchTask={searchTask}
        handleClear={handleClear}
        keyword={keyword}
        handlePending={handlePending}
        handleCompleted={handleCompleted}
        handleAll={handleAll}
        selectedStatus={selectedStatus}
      />
      <TaskList
        tasks={tasks}
        filter={finalFilter}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default Dashboard;
