import Header from "../Header/Header";
import "./Dashboard.css";
import TaskSummary from "../TaskSummary/TaskSummary";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";
import React from "react";

function Dashboard({
  tasks,
  toggleTask,
  deleteTask,
  newTask,
  editTask,
  selectedStatus,
  handleStatus
}) {
  const [keyword, setKeyWord] = React.useState("");
  const lowerKeyword = keyword.toLocaleLowerCase();
  const filterList = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(lowerKeyword) ||
      task.description.toLowerCase().includes(lowerKeyword),
  );
  let finalFilter = filterList;
  if (selectedStatus === "pending") {
    finalFilter = filterList.filter((task) => task.isComplete === false);
  } else if (selectedStatus === "completed") {
    finalFilter = filterList.filter((task) => task.isComplete === true);
  }
  function searchTask(event) {
    setKeyWord(event.currentTarget.value);
  }

  function handleClear() {
    setKeyWord("");
  }
  return (
    <div className="dashboard">
      <Header newTask={newTask} />
      <TaskSummary tasks={tasks} />
      <TaskFilter
        searchTask={searchTask}
        handleClear={handleClear}
        keyword={keyword}
        handleStatus={handleStatus}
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
