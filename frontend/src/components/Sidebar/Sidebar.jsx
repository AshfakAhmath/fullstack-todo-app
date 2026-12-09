import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sideBar">
      <div className="brand">
        <div className="icon">✓</div>
        <p>Taskflow</p>
      </div>
      <nav>
        <p>WORKSPACE</p>
        <button>All tasks</button>
        <button>Pending</button>
        <button>Completed</button>
      </nav>
      <div className="workspace">
        <p>YOUR WORKSPACE</p>
        <p>Personal tasks</p>
      </div>
    </aside>
  );
}

export default Sidebar;
