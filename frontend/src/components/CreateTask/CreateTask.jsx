
function CreateTask({ submitForm, titleError, descError }) {
  return (
    <div className="createTask">
      <h3>Create a new task</h3>
      <p>Add a title and optional description.</p>
      <form action={submitForm}>
        <label htmlFor="task-title">Task title</label>
        <br />
        <input
          type="text"
          name="task-title"
          placeholder="e.g. Learn React hooks"
          required
        />
        {titleError && <div>{titleError}</div>}
        <br />
        <br />
        <label htmlFor="task-description">Description</label>
        <br />
        <input
          type="text"
          name="task-description"
          placeholder="What do you need to do?"
          required
        />
        {descError && <div>{descError}</div>}
        <br />
        <br />
        <button type="reset">Cancel</button>
        <button type="submit">Create task</button>
      </form>
    </div>
  );
}

export default CreateTask;
