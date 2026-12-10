import React from "react";
import EditTask from "../EditTask/EditTask";
import "./TaskItem.css";
function TaskItem({
  id,
  title,
  description,
  toggleTask,
  status,
  deleteTask,
  editTask,
}) {
  const [openEdit, setOpenEdit] = React.useState(false);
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
        <button onClick={() => setOpenEdit(true)}>Edit</button>
        <button onClick={() => deleteTask(id)}>Delete</button>
      </div>
      {openEdit && (
        <EditTask
          id={id}
          editTask={editTask}
          status={status}
          setOpenEdit={setOpenEdit}
          title={title}
          description={description}
        />
      )}
    </div>
  );
}

export default TaskItem;
