import "./TaskFilter.css";

function TaskFilter({ searchTask, handleClear, keyWord }) {
  return (
    <div className="taskFilter">
      <div className="searchContainer">
        <input
          type="text"
          placeholder="Search tasks..."
          name="search"
          value={keyWord}
          onChange={searchTask}
        />
        <button onClick={handleClear}>
          X
        </button>

        <div className="filterContainer">
          <button>All</button>
          <button>Pending</button>
          <button>Completed</button>
        </div>
      </div>
    </div>
  );
}

export default TaskFilter;
