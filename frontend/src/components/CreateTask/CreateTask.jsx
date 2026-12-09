import "./CreateTask.css";
import React from "react";

function CreateTask({ setAddTask, newTask }) {
  const [titleError, setTitleError] = React.useState(false);
  const [descriptionError, setDescriptionError] = React.useState(false);

  function submitForm(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const title = formData.get("task-title").trim();
    const description = formData.get("task-description").trim();

    setTitleError(!title);
    setDescriptionError(!description);

    if (title && description) {
      newTask(title, description);
      setAddTask(false);
    }
  }

  return (
    <div className="createTask">
      <h3>Create a new task</h3>
      <p>Add a title and description.</p>

      <form onSubmit={submitForm}>
        <label htmlFor="task-title">Task title</label>

        <input
          type="text"
          id="task-title"
          name="task-title"
          placeholder="e.g. Learn React hooks"
          required
        />

        {titleError && <div className="errorMessage">Title must be filled</div>}

        <label htmlFor="task-description">Description</label>

        <textarea
          id="task-description"
          name="task-description"
          placeholder="What do you need to do?"
          required
        />

        {descriptionError && (
          <div className="errorMessage">Description must be filled</div>
        )}

        <button type="button" onClick={() => setAddTask(false)}>
          Cancel
        </button>

        <button type="submit">Create task</button>
      </form>
    </div>
  );
}

export default CreateTask;
