import Header from "../Header/Header";
import "./Dashboard.css";
import TaskSummary from "../TaskSummary/TaskSummary";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";

function Dashboard({ tasks, toggleTask, deleteTask, submitForm, titleError, descError }) {
  return (
    <div className="dashboard">
      <Header submitForm={submitForm} titleError={titleError} descError={descError}/>
      <TaskSummary tasks={tasks} />
      <TaskFilter />
      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </div>
  );
}

export default Dashboard;
