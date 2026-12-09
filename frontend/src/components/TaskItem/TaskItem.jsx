import "./TaskItem.css";
function TaskItem({ id, title, description, toggleTask, status, deleteTask }) {
  return (
    <div className="taskItem">
      <input
        type="checkbox"
        name="task"
        id=""
        onChange={() => toggleTask(id)}
        checked={status}
      />
      <div className="taskInfo">
        <p>{title}</p>
        <p>{description}</p>
      </div>
      <div className="status">{status ? "Completed" : "Pending"}</div>
      <div className="action-buttons">
        <button>Edit</button>
        <button onClick={() => deleteTask(id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
