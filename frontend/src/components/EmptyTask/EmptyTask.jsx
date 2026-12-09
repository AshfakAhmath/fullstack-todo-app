import "./EmptyTask.css";

function EmptyTask() {
  return (
    <div className="emptyTask">
      <div className="emptyTaskIcon">📋</div>
      <p>No tasks available</p>
      <p>Your task list is empty.</p>
    </div>
  );
}

export default EmptyTask;
