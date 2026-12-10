import "./TaskFilter.css";

function TaskFilter({
  searchTask,
  handleClear,
  keyword,
  handleStatus,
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
            onClick={() => handleStatus("all")}
            className={selectedStatus === "all" ? "active" : ""}
          >
            All
          </button>
          <button
            onClick={() => handleStatus("pending")}
            className={selectedStatus === "pending" ? "active" : ""}
          >
            Pending
          </button>
          <button
            onClick={() => handleStatus("completed")}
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
