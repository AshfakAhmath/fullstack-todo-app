import "./EmptyTask.css";

function EmptyTask({ icon, heading, desription }) {
  return (
    <div className="emptyTask">
      <div className="emptyTaskIcon">{icon}</div>
      <p>{heading}</p>
      <p>{desription}</p>
    </div>
  );
}

export default EmptyTask;
