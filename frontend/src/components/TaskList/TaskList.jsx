import EmptyTask from "../EmptyTask/EmptyTask";
import TaskItem from "../TaskItem/TaskItem";
import "./TaskList.css";

function TaskList({ tasks, toggleTask, deleteTask, editTask, filter }) {
  const taskArray = filter.map((task) => (
    <TaskItem
      key={task.id}
      id={task.id}
      title={task.title}
      description={task.description}
      status={task.isComplete}
      toggleTask={toggleTask}
      deleteTask={deleteTask}
      editTask={editTask}
    />
  ));
  return (
    <div className="taskList">
      {taskArray}
      {tasks.length === 0 ? (
        <EmptyTask
          icon="📋"
          heading="No tasks available"
          description="Your task list is empty."
        />
      ) : filter.length === 0 ? (
        <EmptyTask
          icon="🔍"
          heading="No matching tasks found"
          description="Try a different keyword."
        />
      ) : null}
    </div>
  );
}

export default TaskList;
