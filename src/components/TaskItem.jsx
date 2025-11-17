import React, { useState, useEffect, useRef } from "react";
import Timer from "./Timer";

function TaskItem({ task, tasks, setTasks }) {
  const [seconds, setSeconds] = useState(task.timeSpent || 0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const intervalRef = useRef(null);

  // Ensure timer stops when task becomes completed from parent
  useEffect(() => {
    if (task.completed) {
      setIsTimerActive(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [task.completed]);

  // Start / Pause toggle (no-op when completed)
  const toggleTimer = () => {
    if (task.completed) return; // don't allow start/pause when completed
    setIsTimerActive(prev => !prev);
  };

  // Delete task
  const handleDelete = () => {
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  // Complete: stop timer, mark completed, save completed duration
  const handleComplete = () => {
    // stop local timer
    setIsTimerActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setTasks(prev =>
      prev.map(t =>
        t.id === task.id
          ? { ...t, completed: true, completedDuration: seconds, timeSpent: seconds }
          : t
      )
    );
  };

  // Undo: mark not completed and resume timer from last recorded seconds
  const handleUndo = () => {
    setTasks(prev => prev.map(t => (t.id === task.id ? { ...t, completed: false } : t)));
    // Start timer after state update — local state controls interval
    setIsTimerActive(true);
  };

  // Timer effect: cleanly start/stop interval
  useEffect(() => {
    if (isTimerActive) {
      // Avoid duplicate intervals
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isTimerActive]);

  // Persist seconds into parent tasks state whenever it changes
  useEffect(() => {
    setTasks(prevTasks =>
      prevTasks.map(t => (t.id === task.id ? { ...t, timeSpent: seconds } : t))
    );
  }, [seconds]);

  // Format seconds for display
  const formatSeconds = s => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`} aria-labelledby={`task-${task.id}-title`}>
      <div className="task-card-main">
        <div className="task-title">
          <h3 id={`task-${task.id}-title`}>{task.name}</h3>
          <span className="time-badge"><Timer seconds={seconds} /></span>
        </div>

        {task.description && <p className="task-desc">{task.description}</p>}

        {/* Show completion summary when completed */}
        {task.completed && (
          <p className="completed-msg">Your task was completed in {formatSeconds(task.completedDuration ?? seconds)}.</p>
        )}
      </div>

      <div className="task-actions">
        {!task.completed && (
          <button
            className="btn"
            onClick={toggleTimer}
            aria-pressed={isTimerActive}
            aria-label={isTimerActive ? `Pause timer for ${task.name}` : `Start timer for ${task.name}`}
          >
            {isTimerActive ? "Pause" : "Start"}
          </button>
        )}

        {!task.completed ? (
          <button
            className="btn outline"
            onClick={handleComplete}
            aria-label={`Mark ${task.name} as completed`}
          >
            Complete
          </button>
        ) : (
          <button
            className="btn outline"
            onClick={handleUndo}
            aria-label={`Undo completion for ${task.name}`}
          >
            Undo
          </button>
        )}

        <button
          className="btn danger"
          onClick={handleDelete}
          aria-label={`Delete ${task.name}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
