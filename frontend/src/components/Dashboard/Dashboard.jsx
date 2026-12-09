import Header from "../Header/Header";
import "./Dashboard.css";
import TaskSummary from "../TaskSummary/TaskSummary";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";

function Dashboard({ tasks, toggleTask, deleteTask, newTask, editTask }) {
  return (
    <div className="dashboard">
      <Header newTask={newTask} />
      <TaskSummary tasks={tasks} />
      <TaskFilter />
      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} editTask={editTask} />
    </div>
  );
}

export default Dashboard;
