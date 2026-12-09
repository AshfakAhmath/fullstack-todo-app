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

  const [titleError, setTitleError] = React.useState("");
  const [descError, setDescError] = React.useState("");
  function submitForm(formData) {
    const title = formData.get("task-title").trim();
    const description = formData.get("task-description").trim();
    if (!title) {
      setTitleError("Title must be filled");
    }
    if (!description) {
      setDescError("Description must be filled");
    }
    if (title && description) {
      setTasks((prevTasks) => [
        ...prevTasks,
        {
          id: nanoid(),
          title: title,
          description: description,
          isComplete: false,
        },
      ]);
      setTitleError("")
      setDescError("");
    }
  }
  return (
    <div className="app">
      <Sidebar />
      <Dashboard
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        submitForm={submitForm}
        titleError={titleError}
        descError={descError}
      />
    </div>
  );
}

export default App;
