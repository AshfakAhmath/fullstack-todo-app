import React from "react";
import Dashboard from "./components/Dashboard/Dashboard";
import Sidebar from "./components/Sidebar/Sidebar";
import { nanoid } from "nanoid";

function App() {
  function returnTaskData() {
    return [
      {
        id: nanoid(),
        title: "Build React components",
        description: "Create reusable UI components",
        isComplete: false,
      },
      {
        id: nanoid(),
        title: "Learn React",
        description: "Practise React fundamentals",
        isComplete: false,
      },
      {
        id: nanoid(),
        title: "Study DSA",
        description: "Solve array problems",
        isComplete: false,
      },
      {
        id: nanoid(),
        title: "Build REST API",
        description: "Implement CRUD operations",
        isComplete: false,
      },
      {
        id: nanoid(),
        title: "Learn PostgreSQL",
        description: "Practise SQL queries",
        isComplete: false,
      },
    ];
  }
  const [tasks, setTasks] = React.useState(() => returnTaskData());

  function toggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function newTask(title, description) {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: nanoid(),
        title: title,
        description: description,
        isComplete: false,
      },
    ]);
  }

  function editTask(title, description, id, isComplete) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: title,
              description: description,
              isComplete: isComplete,
            }
          : task,
      ),
    );
  }

  return (
    <div className="app">
      <Sidebar />
      <Dashboard
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        newTask={newTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;
