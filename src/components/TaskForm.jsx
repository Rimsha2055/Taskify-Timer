import React, { useState } from "react";

function TaskForm({ setTasks }) {
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = e => {
    e.preventDefault();
    if (!taskName.trim()) return;
    setTasks(prev => [
      ...prev,
      { id: Date.now(), name: taskName.trim(), description: description.trim(), completed: false }
    ]);
    setTaskName("");
    setDescription("");
  };

  return (
    <form className="task-form" onSubmit={handleAdd}>
      <div className="form-row">
        <input
          className="input input-lg"
          value={taskName}
          onChange={e => setTaskName(e.target.value)}
          placeholder="Task name (e.g. Prepare slides)"
          aria-label="Task name"
        />

        <input
          className="input"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Short description (optional)"
          aria-label="Description"
        />

        <button className="btn primary" type="submit">Add Task</button>
      </div>
    </form>
  );
}

export default TaskForm;
