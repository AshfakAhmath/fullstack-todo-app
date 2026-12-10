import "./EditTask.css";

import React from "react";
function EditTask({ id, editTask, setOpenEdit, title, description, status }) {
  const [titleError, setTitleError] = React.useState(false);
  const [descriptionError, setDescriptionError] = React.useState(false);

  function handleEdit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const title = formData.get("title").trim();
    const description = formData.get("description").trim();
    const isComplete = formData.get("checkbox") === "on";

    setTitleError(!title);
    setDescriptionError(!description);

    if (title && description) {
      editTask(title, description, id, isComplete);
      setOpenEdit(false);
    }
  }
  return (
    <div className="editTask">
      <h3>Edit task</h3>
      <p>Update the details of your task.</p>
      <form onSubmit={handleEdit}>
        <label htmlFor="title">Task title</label>
        <input type="text" defaultValue={title} name="title" />
        {titleError && (
          <div className="errorMessage">Task title is required.</div>
        )}
        <label htmlFor="description">Description</label>

        <input type="text" defaultValue={description} name="description" />

        {descriptionError && (
          <div className="errorMessage">Description is required.</div>
        )}
        <div className="completionField">
          <input type="checkbox" name="checkbox" defaultChecked={status} />
          <label htmlFor="checkbox">Mark as completed</label>
        </div>

        <div className="formActions">
          <button type="button" onClick={() => setOpenEdit(false)}>
            Cancel
          </button>
          <button type="submit">Save changes</button>
        </div>
      </form>
    </div>
  );
}
export default EditTask;
