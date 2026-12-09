import "./TaskFilter.css";

function TaskFilter() {
  return (
    <div className="taskFilter">
      <div className="searchContainer">
        <input type="text" placeholder="Search tasks..."/>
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
