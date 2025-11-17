import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, setTasks }) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-list empty-state" role="status" aria-live="polite">
        <div className="empty-inner">
          <h3>No tasks yet</h3>
          <p>Add your first task using the form — then press Start to track time.</p>
          <small className="muted">Tip: Use short, actionable task names for better focus.</small>
        </div>
      </div>
    );
  }

  return (
    <section className="task-list" aria-live="polite">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} setTasks={setTasks} tasks={tasks} />
      ))}
    </section>
  );
}

export default TaskList;
