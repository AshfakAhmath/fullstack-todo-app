import SummaryCard from "../SummaryCard/SummaryCard";
import "./TaskSummary.css";
function TaskSummary({ tasks }) {
  let pendingCount = 0;
  let completeCount = 0;

  tasks.forEach((task) => {
    if (task.isComplete) {
      completeCount += 1;
    } else {
      pendingCount += 1;
    }
  });

  return (
    <div className="taskSummary">
      <SummaryCard
        title="Total tasks"
        count={tasks.length}
        description="All tasks in your list"
      />
      <SummaryCard
        title="Pending"
        count={pendingCount}
        description="All tasks in your list"
      />
      <SummaryCard
        title="Completed"
        count={completeCount}
        description="All tasks in your list"
      />
    </div>
  );
}

export default TaskSummary;
