import "./Sidebar.css";

function Sidebar({ handleStatus, selectedStatus }) {
  return (
    <aside className="sideBar">
      <div className="brand">
        <div className="icon">✓</div>
        <p>Taskflow</p>
      </div>
      <nav>
        <p>WORKSPACE</p>
        <button
          className={selectedStatus === "all" ? "active" : ""}
          onClick={() => handleStatus("all")}
          aria-pressed={selectedStatus === "all"}
        >
          All tasks
        </button>
        <button
          className={selectedStatus === "pending" ? "active" : ""}
          onClick={() => handleStatus("pending")}
          aria-pressed={selectedStatus === "pending"}
        >
          Pending
        </button>
        <button
          className={selectedStatus === "completed" ? "active" : ""}
          onClick={() => handleStatus("completed")}
          aria-pressed={selectedStatus === "completed"}
        >
          Completed
        </button>
      </nav>
      <div className="workspace">
        <p>YOUR WORKSPACE</p>
        <p>Personal tasks</p>
      </div>
    </aside>
  );
}

export default Sidebar;
