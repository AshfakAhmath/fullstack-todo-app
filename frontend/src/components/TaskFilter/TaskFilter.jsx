import "./TaskFilter.css";

function TaskFilter({
  searchTask,
  handleClear,
  keyword,
  handlePending,
  handleAll,
  handleCompleted,
  selectedStatus,
}) {
  return (
    <div className="taskFilter">
      <div className="searchContainer">
        <input
          type="text"
          placeholder="Search tasks..."
          name="search"
          value={keyword}
          onChange={searchTask}
        />
        <button onClick={handleClear}>X</button>

        <div className="filterContainer">
          <button
            onClick={handleAll}
            className={selectedStatus === "all" ? "active" : ""}
          >
            All
          </button>
          <button
            onClick={handlePending}
            className={selectedStatus === "pending" ? "active" : ""}
          >
            Pending
          </button>
          <button
            onClick={handleCompleted}
            className={selectedStatus === "completed" ? "active" : ""}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskFilter;
