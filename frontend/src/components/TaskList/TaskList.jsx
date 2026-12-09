import EmptyTask from "../EmptyTask/EmptyTask";
import TaskItem from "../TaskItem/TaskItem";
import "./TaskList.css";

function TaskList({ tasks, toggleTask, deleteTask, editTask }) {
  const taskArray = tasks.map((task) => (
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
      {tasks.length === 0 && <EmptyTask />}
    </div>
  );
}

export default TaskList;
