import React from "react";
function EditTask({ id, editTask }) {
  const [titleError, setTitleError] = React.useState(false);
  const [descriptionError, setDescriptionError] = React.useState(false);

  function handleEdit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const title = formData.get("title").trim();
    const description = formData.get("description").trim();

    setTitleError(!title);
    setDescriptionError(!description);

    if (title && description) {
      editTask(title, description, id);
    }
  }
  return (
    <div className="editTask">
      <h3>Edit task</h3>
      <p>Update the details of your task.</p>
      <form onSubmit={handleEdit}>
        <label htmlFor="title">Task title</label>
        <br />
        <input type="text" placeholder="Build React components" name="title" />
        <br />
        {titleError && (
          <div className="errorMessage">Description must be filled</div>
        )}
        <br />
        <label htmlFor="description">Description</label>
        <br />
        <input
          type="text"
          placeholder="Create reusable UI components"
          name="description"
        />
        <br />
        {descriptionError && (
          <div className="errorMessage">Description must be filled</div>
        )}
        <br />
        <input type="checkbox" name="checkbox" id="" />
        <label htmlFor="checkbox">Mark as completed</label>
        <br />
        <button type="button">Cancel</button>
        <button type="submit">Save changes</button>
      </form>
    </div>
  );
}
export default EditTask;
